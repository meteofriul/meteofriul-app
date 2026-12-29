"""FVG operator CLI boundary tests; no Cloud access or object mutation."""
from contextlib import redirect_stdout
import io
import json
import os
from types import SimpleNamespace
from unittest import TestCase
from unittest.mock import patch

from icon_fvg_operator_cli import main


PROJECT = "meteofriul-pilot-20260906"
IMAGE = "europe-west1-docker.pkg.dev/" + PROJECT + "/weather/worker@sha256:" + "a" * 64


class FvgOperatorCliTests(TestCase):
    def args(self):
        return ["--project", PROJECT, "--region", "europe-west1",
            "--job", "pilot-icon", "--scheduler", "pilot-icon-refresh",
            "--operator-job", "pilot-icon-budget-operator",
            "--state-bucket", PROJECT + "-state", "--data-bucket", PROJECT + "-data",
            "--object-prefix", "pilot", "--approved-image", IMAGE,
            "--approved-source-commit", "b" * 40]

    def test_execute_from_workstation_is_rejected_before_credentials(self):
        with patch.dict(os.environ, {}, clear=True):
            with self.assertRaisesRegex(ValueError, "isolated Cloud Run operator job"):
                main(self.args() + ["--execute"])

    def test_inspect_reads_fence_and_pointer_without_mutation(self):
        output = io.StringIO()
        active = SimpleNamespace(record={"phase": "manual_review",
            "source_run_id": "20261226T120000Z"}, etag="7")
        snapshot = SimpleNamespace(document={"latest": {"source_run_id": "20261226T000000Z"}})
        with patch.dict(os.environ, {}, clear=True), \
             patch("google.auth.default", return_value=(object(), PROJECT)), \
             patch("google.auth.transport.requests.AuthorizedSession"), \
             patch("google.cloud.storage.Client"), \
             patch("icon_fvg_operator_cli.LiveCloudEvidence") as evidence, \
             patch("local_pipeline.gcs_object_store.GCSObjectStore", return_value=object()), \
             patch("local_pipeline.contract_v1.load_catalog", return_value={}), \
             patch("local_pipeline.contract_publisher.ContractV1Publisher") as publisher, \
             patch("local_pipeline.icon_recovery.Recovery") as recovery, \
             redirect_stdout(output):
            evidence.return_value.guard.side_effect = ValueError("scheduler not paused")
            recovery.return_value.active.return_value = active
            publisher.return_value.read_verified_latest_snapshot.return_value = snapshot
            self.assertEqual(main(self.args()), 0)
            recovery.return_value.rebase_fvg_budget_failure.assert_not_called()
        report = json.loads(output.getvalue())
        self.assertEqual(report["operator_guard"], "blocked")
        self.assertEqual(report["active_run"], "20261226T120000Z")
        self.assertEqual(report["published_run"], "20261226T000000Z")

    def test_execute_refuses_changed_fence_before_rebase(self):
        job = "pilot-icon-budget-operator"
        env = {"CLOUD_RUN_JOB": job, "CLOUD_RUN_EXECUTION": job + "-one",
               "GOOGLE_CLOUD_PROJECT": PROJECT, "WEATHER_FVG_BUDGET_OPERATOR": "approved"}
        args = self.args() + ["--execute", "--operator-service-account", "operator@example.invalid",
            "--writer-inventory-b64", "e30=", "--writer-inventory-sha256", "c" * 64,
            "--incident-id", "a" * 32, "--expected-etag", "8",
            "--expected-owner-sha256", "b" * 64,
            "--failed-run", "20261226T120000Z", "--published-run", "20261226T000000Z"]
        active = SimpleNamespace(record={"phase": "manual_review",
            "source_run_id": "20261226T120000Z"}, etag="7")
        snapshot = SimpleNamespace(document={"latest": {"source_run_id": "20261226T000000Z"}})
        with patch.dict(os.environ, env, clear=True), \
             patch("google.auth.default", return_value=(object(), PROJECT)), \
             patch("google.auth.transport.requests.AuthorizedSession"), \
             patch("google.cloud.storage.Client"), \
             patch("icon_fvg_operator_cli._inventory_bytes", return_value={}), \
             patch("icon_fvg_operator_cli.LiveCloudEvidence"), \
             patch("local_pipeline.gcs_object_store.GCSObjectStore", return_value=object()), \
             patch("local_pipeline.contract_v1.load_catalog", return_value={}), \
             patch("local_pipeline.contract_publisher.ContractV1Publisher") as publisher, \
             patch("local_pipeline.icon_recovery.Recovery") as recovery:
            recovery.return_value.active.return_value = active
            publisher.return_value.read_verified_latest_snapshot.return_value = snapshot
            with self.assertRaisesRegex(ValueError, "evidence differs"):
                main(args)
            recovery.return_value.rebase_fvg_budget_failure.assert_not_called()


if __name__ == "__main__":
    from unittest import main as unittest_main
    unittest_main()
