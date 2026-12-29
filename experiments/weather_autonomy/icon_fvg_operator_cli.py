"""One-off FVG ICON budget-fence rebase in an isolated Cloud Run operator job.

Inspection is read-only. Execution requires the same live maintenance guard
as the national operator and does not download GRIB data or publish weather.
"""
import argparse
from datetime import datetime, timezone
import hashlib
import json
import os

from icon_operator_cli import LiveCloudEvidence, _inventory_bytes


def main(argv=None):
    parser = argparse.ArgumentParser(description="Inspect or rebase the FVG ICON budget fence")
    for key in ("project", "region", "job", "scheduler", "operator-job", "state-bucket",
                "data-bucket", "object-prefix", "approved-image", "approved-source-commit"):
        parser.add_argument("--" + key, required=True)
    parser.add_argument("--writer-inventory-sha256")
    parser.add_argument("--writer-inventory")
    parser.add_argument("--writer-inventory-b64")
    parser.add_argument("--execute", action="store_true")
    parser.add_argument("--operator-service-account")
    for key in ("incident-id", "expected-etag", "expected-owner-sha256", "failed-run",
                "published-run"):
        parser.add_argument("--" + key)
    args = parser.parse_args(argv)
    if args.execute and (os.environ.get("CLOUD_RUN_JOB") != args.operator_job
            or os.environ.get("GOOGLE_CLOUD_PROJECT") != args.project
            or not os.environ.get("CLOUD_RUN_EXECUTION", "").startswith(args.operator_job + "-")
            or os.environ.get("WEATHER_FVG_BUDGET_OPERATOR") != "approved"
            or not args.operator_service_account or not args.writer_inventory_b64
            or not args.writer_inventory_sha256):
        raise ValueError("FVG execution requires the approved isolated Cloud Run operator job")
    os.environ["WEATHER_CLOUD_PROJECT"] = args.project
    os.environ["WEATHER_STATE_BUCKET"] = args.state_bucket
    os.environ["WEATHER_DATA_BUCKET"] = args.data_bucket
    os.environ["WEATHER_OBJECT_PREFIX"] = args.object_prefix

    import google.auth
    from google.auth.transport.requests import AuthorizedSession
    from google.cloud import storage
    from local_pipeline.contract_v1 import ICON_PROVIDER, canonical_json_bytes, load_catalog
    from local_pipeline.contract_publisher import ContractV1Publisher
    from local_pipeline.gcs_object_store import GCSObjectStore
    from local_pipeline.icon_checkpoint import read_checkpoint
    from local_pipeline.icon_recovery import Recovery

    credentials, authenticated_project = google.auth.default(
        scopes=["https://www.googleapis.com/auth/cloud-platform"])
    if authenticated_project != args.project:
        raise ValueError("FVG operator authenticated project differs")
    inventory = _inventory_bytes(args) if (args.writer_inventory or args.writer_inventory_b64) else None
    execution = os.environ.get("CLOUD_RUN_EXECUTION") if args.execute else None
    evidence = LiveCloudEvidence(AuthorizedSession(credentials), project=args.project,
        region=args.region, job=args.job, scheduler=args.scheduler, operator_job=args.operator_job,
        image=args.approved_image, source_commit=args.approved_source_commit,
        state_bucket=args.state_bucket, data_bucket=args.data_bucket,
        object_prefix=args.object_prefix, writer_inventory=inventory,
        operator_service_account=args.operator_service_account, execution=execution,
        operator_mode="fvg_budget")
    try:
        evidence.guard()
    except Exception:
        if args.execute:
            raise
        guard_status = "blocked"
    else:
        guard_status = "ready"
    client = storage.Client(project=args.project, credentials=credentials)
    state = GCSObjectStore(client.bucket(args.state_bucket))
    data = GCSObjectStore(client.bucket(args.data_bucket))
    catalog = load_catalog()
    publisher = ContractV1Publisher(data, catalog)
    recovery = Recovery(state, "fvg")

    def verified_public_run():
        snapshot = publisher.read_verified_latest_snapshot(ICON_PROVIDER)
        if snapshot is None:
            raise ValueError("FVG public pointer cannot be verified")
        return snapshot.document["latest"]["source_run_id"]

    active = recovery.active()
    published_run = verified_public_run()
    observed = {"active_phase": active.record["phase"] if active else None,
        "active_run": active.record["source_run_id"] if active else None,
        "active_etag": active.etag if active else None,
        "active_sha256": hashlib.sha256(canonical_json_bytes(active.record)).hexdigest() if active else None,
        "published_run": published_run}
    if not args.execute:
        print(json.dumps({"status": "inspected", "operator_guard": guard_status,
            **observed}, sort_keys=True), flush=True)
        return 0
    if (not all((args.incident_id, args.expected_etag, args.expected_owner_sha256,
                 args.failed_run, args.published_run))
            or observed["active_phase"] != "manual_review"
            or observed["active_run"] != args.failed_run
            or observed["active_etag"] != args.expected_etag
            or observed["active_sha256"] != args.expected_owner_sha256
            or observed["published_run"] != args.published_run):
        raise ValueError("FVG operator evidence differs from live state")

    def source_budget(cycle):
        from run_pilot import (MAX_BYTES, SourceBudgetExceeded, StreamingReader,
            _field_urls_for_run, preflight_source_budget)
        run = datetime.strptime(cycle, "%Y%m%dT%H%M%SZ").strftime("%Y%m%d%H")
        reader = StreamingReader()
        try:
            reader.max_bytes = 4 * 1024**2
            urls = _field_urls_for_run(reader, run)
            reader.max_bytes = MAX_BYTES
            try:
                preflight_source_budget(reader, urls, run)
            except SourceBudgetExceeded as error:
                details = error.weather_diagnostics
                return {key: details[key] for key in (
                    "reason_code", "source_run_id", "observed_bytes", "limit_bytes", "component")}
            raise ValueError("FVG failed source no longer exceeds its budget")
        finally:
            reader.session.close()

    result = recovery.rebase_fvg_budget_failure(now=datetime.now(timezone.utc),
        incident_id=args.incident_id, expected_etag=args.expected_etag,
        expected_owner_sha256=args.expected_owner_sha256,
        failed_run=args.failed_run, published_run=args.published_run,
        execution=execution, quiescent=evidence.guard,
        guard_clock=lambda: datetime.now(timezone.utc), current_run=verified_public_run,
        verify=lambda cycle: verified_public_run() == cycle,
        checkpoint=lambda cycle, slot: read_checkpoint(state, slot=slot, catalog=catalog),
        manifest_absent=lambda cycle: not data.exists(
            f"weather/v1/{ICON_PROVIDER}/runs/{cycle}/manifest.json"),
        source_budget=source_budget)
    print(json.dumps(result, sort_keys=True), flush=True)
    return 0 if result["status"] == "no_op" else 1


if __name__ == "__main__":
    from local_pipeline.operational_diagnostics import emit, error_fields
    try:
        raise SystemExit(main())
    except Exception as error:
        reason = {
            "FVG execution requires the approved isolated Cloud Run operator job": "operator_runtime_required",
            "FVG operator authenticated project differs": "project_identity_mismatch",
            "FVG operator evidence differs from live state": "fence_evidence_changed",
            "FVG public pointer cannot be verified": "public_pointer_unverified",
            "FVG failed source no longer exceeds its budget": "source_budget_changed",
        }.get(str(error), "operator_validation_failed") if type(error) is ValueError else "operator_error"
        emit("icon_fvg_operator_failed", **{**error_fields(error), "provider": "icon",
            "stage": "operator", "reason_code": reason, "status": "failed", "severity": "ERROR"})
        raise SystemExit(2) from None
