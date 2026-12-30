"""Inventory every local editorial record used by Scopri and its calendar.

This is a structural audit. A populated source field does not mean that the
source page or the Friulian wording has been independently checked.
"""

from __future__ import annotations

import argparse
import csv
import json
import re
from collections import Counter
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "frontend" / "src" / "data"
OUTPUT = ROOT / "docs" / "operations" / "SCOPRI_FULL_EDITORIAL_INVENTORY_20261230.csv"
META_COPY = re.compile(
    r"\b(?:qui il tono deve|chi il ton al à di|non tutto deve diventare card|"
    r"no dut al à di deventâ schede|testo da rivedere|test di contenuto|"
    r"placeholder|tbd|todo)\b",
    re.IGNORECASE,
)
FORMULAIC_MEMORY = re.compile(
    r"\b(?:una memoria|una voce|una traccia|una nota jazz|"
    r"da raccontare con tono|utile per dare spazio|non tutto deve diventare)\b",
    re.IGNORECASE,
)
ROWS: list[dict[str, str]] = []


def read(relative: str):
    return json.loads((DATA / relative).read_text(encoding="utf-8"))


def localized(value, language: str) -> str:
    if isinstance(value, dict):
        return str(value.get(language) or "").strip()
    return str(value or "").strip()


def source_label(source) -> str:
    if isinstance(source, dict):
        return str(source.get("label") or source.get("url") or "").strip()
    return str(source or "").strip()


def source_url(source) -> str:
    return str(source.get("url") or "").strip() if isinstance(source, dict) else ""


def add(*, surface: str, kind: str, record_id: str, ready: bool,
        title=None, body=None, source=None, it_status="", fur_status="",
        path: str, requires_body: bool = True, flags=()):
    it_title, fur_title = localized(title, "it"), localized(title, "fur")
    it_body, fur_body = localized(body, "it"), localized(body, "fur")
    findings = list(flags)
    if ready:
        if not it_title or not fur_title:
            findings.append("missing_title")
        if requires_body and (not it_body or not fur_body):
            findings.append("missing_body")
        if not source_label(source):
            findings.append("missing_source_metadata")
        if META_COPY.search(" ".join((it_title, fur_title, it_body, fur_body))):
            findings.append("internal_editorial_copy")
        if kind == "memory" and FORMULAIC_MEMORY.search(it_body):
            findings.append("formulaic_memory_candidate")
        if kind == "memory" and 0 < len(it_body.split()) < 20:
            findings.append("short_memory_candidate")
    ROWS.append({
        "surface": surface, "kind": kind, "id": record_id,
        "ready": str(ready).lower(), "it_status": str(it_status or ""),
        "fur_status": str(fur_status or ""), "title_it": it_title,
        "title_fur": fur_title, "body_it": it_body, "body_fur": fur_body,
        "it_words": str(len(it_body.split())), "fur_words": str(len(fur_body.split())),
        "source": source_label(source), "source_url": source_url(source),
        "flags": "|".join(dict.fromkeys(findings)),
        "file": path,
    })


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--strict", action="store_true", help="fail while Scopri editorial blockers remain")
    args = parser.parse_args()
    profiles = read("discover/municipalityProfiles.json")["profiles"]
    for profile in profiles:
        ready = profile.get("readyForUi") is True
        status = profile.get("languageStatus") or {}
        add(surface="Scopri", kind="municipality", record_id=profile["id"],
            ready=ready, title=profile.get("title"), body=profile.get("summary"),
            source=profile.get("source"), it_status=status.get("it"),
            fur_status=status.get("fur"), path="discover/municipalityProfiles.json")
        for milestone in profile.get("milestones") or []:
            add(surface="Scopri", kind="municipality_milestone",
                record_id=f"{profile['id']}:{milestone['id']}", ready=ready,
                title=milestone.get("label"), source=milestone.get("source") or profile.get("source"),
                it_status=(milestone.get("languageReview") or {}).get("it", {}).get("approvalBasis", "inherited"),
                fur_status=(milestone.get("languageReview") or {}).get("fur", {}).get("approvalBasis", "inherited"),
                path="discover/municipalityProfiles.json", requires_body=False)

    for record in read("discover/localMemory.json")["records"]:
        status = record.get("languageStatus") or {}
        add(surface="Scopri", kind="memory", record_id=record["id"],
            ready=record.get("readyForUi") is True,
            title=record.get("title"), body=record.get("summary"),
            source=record.get("source"), it_status=status.get("it"),
            fur_status=status.get("fur"), path="discover/localMemory.json")

    review_paths = ["ostermannNarrativeReview.json"] + [
        f"ostermannNarrativeReviewTranche{number:02d}.json" for number in range(2, 6)
    ]
    reviews = {item["id"]: item for path in review_paths for item in read(path)}
    display_corrections = {item["id"]: item for item in
                           read("discover/ostermannDisplayCorrections.json")["records"]}
    raw_culture = read("ostermannCulturalDiscover.json")
    for path in ("ostermannCulturalDiscover.json", "discover/institutionalRituals.json",
                 "discover/institutionalArchive.json"):
        for record in raw_culture if path == "ostermannCulturalDiscover.json" else read(path):
            if record["id"] == "ost-0050-san-giorgio-primavera":
                continue  # Superseded in Scopri only; still in the Almanacco source.
            reviewed = reviews.get(record["id"])
            display_correction = display_corrections.get(record["id"])
            status = record.get("languageStatus") or {}
            ready = record.get("readyForUi") is not False and record.get("editorialStatus") in (
                "ready_it", "archive_context")
            add(surface="Scopri", kind="culture", record_id=record["id"],
                ready=ready, title=reviewed.get("title") if reviewed else record.get("title"),
                body=reviewed.get("text") if reviewed else
                     (display_correction.get("text") if display_correction else record.get("text")),
                source=record.get("source"),
                it_status="approved_story" if reviewed else status.get("it"),
                fur_status="approved_story" if reviewed else status.get("fur"),
                path=f"{path} + discover/ostermannDisplayCorrections.json"
                     if display_correction else path,
                flags=("it_not_approved" if ready and not reviewed and status.get("it") != "approved" else "",))

    sayings = read("discover/traditionalSayings.json")["records"]
    for record in sayings:
        status = record.get("languageStatus") or {}
        add(surface="Scopri", kind="saying", record_id=record["id"],
            ready=record.get("readyForUi") is True, title=record.get("title"),
            body=record.get("summary"), source=record.get("source"),
            it_status=status.get("it"), fur_status=status.get("fur"),
            path="discover/traditionalSayings.json")

    proverbs = {item["id"]: item for item in read("almanac/proverbs.json")}
    for descriptor in read("discover/traditionalSayingAlmanacReuse.json")["records"]:
        proverb = proverbs[descriptor["proverbId"]]
        review = proverb.get("editorialReview") or {}
        ready = review.get("it") == review.get("fur") == "approved"
        add(surface="Scopri", kind="reused_saying",
            record_id=f"saying-almanac-{proverb['id']}", ready=ready,
            title={"it": proverb.get("it"), "fur": proverb.get("fur")},
            # buildReusedAlmanacRecord in traditionalSayings.js currently sets
            # summary to empty strings, regardless of descriptor fields.
            # Audit the effective UI body, not a future descriptor draft.
            body={"it": "", "fur": ""}, source=proverb.get("source"),
            it_status=review.get("it"), fur_status=review.get("fur"),
            path="discover/traditionalSayingAlmanacReuse.json",
            flags=("no_scopri_context" if ready else "",))

    for month, tips in read("almanac/earthTips.json").items():
        for index, tip in enumerate(tips):
            add(surface="Scopri/Almanacco", kind="earth_tip",
                record_id=f"{month}:{index + 1}", ready=True,
                title={"it": "Consiglio della terra", "fur": "Consei de tiere"},
                body=tip, source=tip.get("source"),
                it_status=(tip.get("editorialReview") or {}).get("it"),
                fur_status=(tip.get("editorialReview") or {}).get("fur"),
                path="almanac/earthTips.json",
                flags=("no_item_review_metadata" if not tip.get("editorialReview") else "",))

    saints = read("almanac/saints.json")
    for day, profile in read("almanac/saintProfiles.json").items():
        saint = saints.get(day, saints.get("default", {}))
        add(surface="Almanacco calendar", kind="saint_profile", record_id=day,
            ready=profile.get("description_it_status") == "curated"
                  and profile.get("description_fur_status") == "curated",
            title={"it": saint.get("name_it"), "fur": saint.get("name_fur")},
            body={"it": profile.get("description_it"), "fur": profile.get("description_fur")},
            source={"label": profile.get("profile_source"),
                    "url": profile.get("profile_source_url")},
            it_status=profile.get("description_it_status"),
            fur_status=profile.get("description_fur_status"),
            path="almanac/saintProfiles.json")

    for proverb in proverbs.values():
        review = proverb.get("editorialReview") or {}
        eligible = proverb.get("almanacEligible") is True
        add(surface="Almanacco", kind="proverb", record_id=proverb["id"],
            ready=eligible,
            title={"it": proverb.get("it"), "fur": proverb.get("fur")},
            source=proverb.get("source"), it_status=review.get("it"),
            fur_status=review.get("fur"), path="almanac/proverbs.json",
            requires_body=False,
            flags=("almanac_language_review_open" if eligible
                   and (review.get("it") != "approved" or review.get("fur") != "approved")
                   else "",))

    for row in ROWS:
        row["flags"] = "|".join(flag for flag in row["flags"].split("|") if flag)
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    with OUTPUT.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=ROWS[0].keys(), lineterminator="\n")
        writer.writeheader()
        writer.writerows(ROWS)
    hard_flags = {"internal_editorial_copy", "no_scopri_context", "it_not_approved",
                  "missing_source_metadata", "no_item_review_metadata"}
    blockers = [row for row in ROWS if row["surface"].startswith("Scopri")
                and any(flag in hard_flags for flag in row["flags"].split("|"))]
    print(json.dumps({
        "rows": len(ROWS),
        "kinds": dict(Counter(row["kind"] for row in ROWS)),
        "flags": dict(Counter(flag for row in ROWS for flag in row["flags"].split("|") if flag)),
        "scopri_blockers": len(blockers),
        "output": str(OUTPUT.relative_to(ROOT)),
    }, ensure_ascii=False))
    return 1 if args.strict and blockers else 0


if __name__ == "__main__":
    raise SystemExit(main())
