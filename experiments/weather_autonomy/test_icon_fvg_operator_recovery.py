"""Offline FVG budget-fence operator tests; no Cloud API or GRIB download."""
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest import TestCase, main
from unittest.mock import Mock, patch

from local_pipeline.contract_v1 import canonical_json_bytes
from local_pipeline.icon_recovery import FenceLost, Recovery, result
from local_pipeline.sqlite_object_store import ObjectNotFound, ObjectStoreError, SQLiteObjectStore


NOW = datetime(2026, 12, 29, 10, tzinfo=timezone.utc)
PUBLISHED = "20261226T000000Z"
FAILED = "20261226T120000Z"
NEW = "20261229T000000Z"
INCIDENT = "a" * 32


class FvgBudgetOperatorTests(TestCase):
    def setUp(self):
        self.temp = TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.state = SQLiteObjectStore(Path(self.temp.name) / "state.sqlite")
        self.recovery = Recovery(self.state, "fvg")
        original = self.recovery.begin(None, FAILED, "20261226-pm", "fvg-old")
        self.old = self.recovery.transition(original, "manual_review")
        self.published = {PUBLISHED}
        self.quiescent = Mock(return_value=self.guard())
        self.current_run = Mock(return_value=PUBLISHED)
        self.source_budget = Mock(return_value=self.budget())

    @staticmethod
    def guard(**changes):
        value = {"scheduler_paused": True, "active_executions": 0,
            "deployed_fence_aware": True, "legacy_invocations_blocked": True,
            "observed_at_utc": NOW.strftime("%Y-%m-%dT%H:%M:%SZ"),
            "evidence_sha256": "c" * 64}
        value.update(changes)
        return value

    @staticmethod
    def budget(**changes):
        value = {"reason_code": "icon_source_file_size_exceeded", "source_run_id": FAILED,
            "observed_bytes": 128587839, "limit_bytes": 100 * 1024**2,
            "component": "T_2M"}
        value.update(changes)
        return value

    def call(self, **overrides):
        args = dict(now=NOW, incident_id=INCIDENT, expected_etag=self.old.etag,
            expected_owner_sha256=hashlib.sha256(canonical_json_bytes(self.old.record)).hexdigest(),
            failed_run=FAILED, published_run=PUBLISHED,
            execution="fvg-operator-once", quiescent=self.quiescent,
            guard_clock=lambda: NOW, current_run=self.current_run,
            verify=lambda cycle: cycle in self.published,
            checkpoint=lambda *_: None, manifest_absent=lambda _: True,
            source_budget=self.source_budget)
        args.update(overrides)
        return self.recovery.rebase_fvg_budget_failure(**args)

    def incident(self):
        return json.loads(self.state.get(self.recovery.prefix + f"incidents/{INCIDENT}.json").body)

    def test_exact_rebase_preserves_claim_and_next_ordinary_cycle_can_publish(self):
        claim_key = self.recovery.prefix + f"runs/{FAILED}/acquisition.json"
        claim = self.state.get(claim_key).body
        outcome = self.call()
        self.assertEqual(outcome, result("no_op", "fvg_budget_rebased_to_verified_publication", PUBLISHED))
        self.assertEqual(self.recovery.active().record["phase"], "completed")
        self.assertEqual(self.recovery.active().record["source_run_id"], PUBLISHED)
        self.assertEqual(self.state.get(claim_key).body, claim)
        self.assertEqual(self.incident()["failed_owner"], self.old.record)
        self.assertEqual(self.incident()["source_budget"], self.budget())
        self.source_budget.assert_called_once_with(FAILED)
        self.assertEqual(self.call()["reason"], "fvg_budget_rebase_already_completed")

        prepared = {}
        def acquire(cycle, slot):
            prepared[(cycle, slot)] = {"cycle": cycle}
            return prepared[(cycle, slot)]
        def publish(frozen):
            self.published.add(frozen["cycle"])
            self.current_run.return_value = frozen["cycle"]
            return result("published", "publication_committed", frozen["cycle"])
        next_outcome = self.recovery.run(now=NOW, execution="fvg-next", high_water=PUBLISHED,
            verified_run=PUBLISHED, discover=lambda _: "2026122900",
            checkpoint=lambda cycle, slot: prepared.get((cycle, slot)), acquire=acquire,
            publish=publish, verify=lambda cycle: cycle in self.published)
        self.assertEqual(next_outcome["status"], "published")
        self.assertEqual(next_outcome["source_run_id"], NEW)

    def test_missing_proof_cannot_rebase(self):
        cases = ({"expected_etag": "1"}, {"expected_owner_sha256": "b" * 64},
            {"failed_run": PUBLISHED}, {"published_run": FAILED},
            {"incident_id": "invalid"}, {"execution": "ordinary-worker"},
            {"quiescent": lambda: self.guard(scheduler_paused=False)},
            {"quiescent": lambda: self.guard(active_executions=1)},
            {"current_run": lambda: FAILED}, {"checkpoint": lambda *_: {}},
            {"manifest_absent": lambda _: False},
            {"source_budget": lambda _: self.budget(observed_bytes=10)},
            {"source_budget": lambda _: self.budget(source_run_id=NEW)})
        for changes in cases:
            with self.subTest(changes=changes), self.assertRaises((ValueError, FenceLost)):
                self.call(**changes)
            self.assertEqual(self.recovery.active(), self.old)
        with self.assertRaises(ObjectNotFound):
            self.incident()

    def test_missing_claim_and_wrong_product_cannot_rebase(self):
        with patch.object(self.state, "get", side_effect=lambda key, get=self.state.get: (
                (_ for _ in ()).throw(ObjectNotFound(key))
                if key.endswith(f"runs/{FAILED}/acquisition.json") else get(key))):
            with self.assertRaises(ObjectNotFound):
                self.call()
        with self.assertRaises(ValueError):
            Recovery(self.state, "national").rebase_fvg_budget_failure(
                now=NOW, incident_id=INCIDENT, expected_etag=self.old.etag,
                expected_owner_sha256="b" * 64, failed_run=FAILED,
                published_run=PUBLISHED, execution="fvg-operator-once",
                quiescent=self.quiescent, guard_clock=lambda: NOW,
                current_run=self.current_run, verify=lambda _: True,
                checkpoint=lambda *_: None, manifest_absent=lambda _: True,
                source_budget=self.source_budget)
        self.assertEqual(self.recovery.active(), self.old)

    def test_lost_cas_response_reconciles_exact_owner(self):
        original = self.state.compare_and_swap
        losses = []
        def lose(key, body, **kwargs):
            response = original(key, body, **kwargs)
            if key == self.recovery.key and not losses:
                losses.append(True)
                raise ObjectStoreError("response lost")
            return response
        with patch.object(self.state, "compare_and_swap", side_effect=lose):
            self.assertEqual(self.call()["reason"], "fvg_budget_rebased_to_verified_publication")
        self.assertEqual(len(losses), 1)
        self.assertEqual(self.recovery.active().record["source_run_id"], PUBLISHED)

    def test_lost_incident_create_response_reconciles_exact_bytes(self):
        original = self.state.put
        losses = []
        def lose(key, body, **kwargs):
            response = original(key, body, **kwargs)
            if key.endswith(f"incidents/{INCIDENT}.json") and not losses:
                losses.append(True)
                raise ObjectStoreError("response lost")
            return response
        with patch.object(self.state, "put", side_effect=lose):
            self.assertEqual(self.call()["reason"], "fvg_budget_rebased_to_verified_publication")
        self.assertEqual(len(losses), 1)
        self.assertEqual(self.incident()["failed_owner"], self.old.record)

    def test_incident_survives_interruption_before_cas_without_source_reprobe(self):
        with patch.object(self.recovery, "replace", side_effect=FenceLost("interrupted")):
            with self.assertRaises(FenceLost):
                self.call()
        self.assertEqual(self.recovery.active(), self.old)
        self.assertEqual(self.incident()["source_budget"], self.budget())
        self.source_budget.side_effect = ValueError("source directory expired")
        self.assertEqual(self.call()["reason"], "fvg_budget_rebased_to_verified_publication")
        self.source_budget.assert_called_once_with(FAILED)


if __name__ == "__main__":
    main()
