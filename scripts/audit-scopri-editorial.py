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
from datetime import date, timedelta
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
UNEXPECTED_SCRIPT = re.compile(r"[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]")
WHY_ABSOLUTE = re.compile(r"\b(?:unico|unica|solo|sola|sempre|mai|nessun[oa]?)\b", re.IGNORECASE)
WHY_HEALTH = re.compile(
    r"\b(?:terapeutic[aoie]|curativ[aoie]|salute|infezion[ei]|guarigion[ei]|"
    r"guarire|malatti[ae]|medicina|velenos[oi])\b", re.IGNORECASE
)
ROWS: list[dict[str, str]] = []


def read(relative: str):
    return json.loads((DATA / relative).read_text(encoding="utf-8"))


def localized(value, language: str) -> str:
    if isinstance(value, dict):
        return str(value.get(language) or "").strip()
    return str(value or "").strip()


def source_label(source) -> str:
    if isinstance(source, list):
        return " · ".join(filter(None, (source_label(item) for item in source)))
    if isinstance(source, dict):
        return str(source.get("label") or source.get("url") or "").strip()
    return str(source or "").strip()


def source_url(source) -> str:
    if isinstance(source, list):
        return " | ".join(filter(None, (source_url(item) for item in source)))
    return str(source.get("url") or "").strip() if isinstance(source, dict) else ""


def add(*, surface: str, kind: str, record_id: str, ready: bool,
        title=None, body=None, source=None, it_status="", fur_status="",
        path: str, requires_body: bool = True, flags=()):
    it_title, fur_title = localized(title, "it"), localized(title, "fur")
    it_body, fur_body = localized(body, "it"), localized(body, "fur")
    findings = [flag for flag in flags if flag]
    if not ready:
        findings.append("not_ready")
    if ready or kind == "why":
        if not it_title or not fur_title:
            findings.append("missing_title")
        if requires_body and (not it_body or not fur_body):
            findings.append("missing_body")
        if not source_label(source):
            findings.append("missing_source_metadata")
        if META_COPY.search(" ".join((it_title, fur_title, it_body, fur_body))):
            findings.append("internal_editorial_copy")
        if UNEXPECTED_SCRIPT.search(" ".join((it_title, fur_title, it_body, fur_body))):
            findings.append("unexpected_script")
        if it_body and it_body == fur_body and len(it_body.split()) >= 8:
            findings.append("identical_it_fur_body")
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
    milestone_sources = read("discover/municipalityMilestoneSources.json")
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
                title=milestone.get("label"), source=milestone.get("source")
                    or milestone_sources.get(milestone["id"]) or profile.get("source"),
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

    why_catalog = read("discover/pilotWhyCatalog.json")
    why_first = read("discover/pilotWhyPalmanova.json")
    why_corrections = read("discover/pilotWhySourceCorrections.json")["records"]
    why_records = why_catalog["records"]
    why_schedule = why_catalog["schedule"]
    why_ids = [record["id"] for record in why_records]
    why_by_id = {record["id"]: record for record in why_records}
    why_corrections_by_id = {record["id"]: record for record in why_corrections}
    if (len(why_corrections_by_id) != len(why_corrections)
            or not set(why_corrections_by_id).issubset(why_by_id)
            or "why-001" in why_corrections_by_id):
        raise ValueError("Le correzioni I perché hanno ID duplicati o sconosciuti")
    leap_days = {(date(2028, 1, 1) + timedelta(days=offset)).strftime("%m-%d")
                 for offset in range(366)}
    if len(why_ids) != len(why_by_id) or set(why_schedule) != leap_days or any(
        record_id not in why_by_id or day not in why_by_id[record_id].get("dateKeys", [])
        for day, record_id in why_schedule.items()
    ):
        raise ValueError("Il calendario I perché ha date mancanti, ID sconosciuti o finestre incoerenti")
    scheduled_ids = set(why_schedule.values())
    for raw in why_records:
        correction = why_first if raw["id"] == "why-001" else why_corrections_by_id.get(raw["id"])
        record = {**raw, **correction} if correction else raw
        review = record.get("review") or {}
        cited_sources = record.get("sources") or []
        source_checked = bool(review.get("sourceCheckedAt")) and bool(cited_sources) and all(
            isinstance(source, dict) and str(source.get("url") or "").startswith("https://")
            for source in cited_sources
        )
        answer = record.get("answer") or {}
        body = {language: " ".join(answer.get(language)) if isinstance(answer.get(language), list)
                else answer.get(language, "") for language in ("it", "fur")}
        add(surface="Scopri", kind="why", record_id=raw["id"],
            ready=raw["id"] in scheduled_ids,
            title=record.get("question"), body=body,
            source=record.get("sources"),
            it_status=review.get("method") or why_catalog["metadata"].get("editorialStatus"),
            fur_status=review.get("furReviewMethod") or why_catalog["metadata"].get("friulianReviewStatus"),
            path="discover/pilotWhyCatalog.json + discover/pilotWhyPalmanova.json"
                if raw["id"] == "why-001" else
                "discover/pilotWhyCatalog.json + discover/pilotWhySourceCorrections.json"
                if correction else "discover/pilotWhyCatalog.json",
            flags=("why_source_review_open" if not source_checked else "",
                   "why_not_scheduled" if raw["id"] not in scheduled_ids else "",
                   "absolute_claim_candidate" if WHY_ABSOLUTE.search(body["it"]) else "",
                   "health_claim_candidate" if WHY_HEALTH.search(body["it"]) else ""))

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
    descriptors = read("discover/traditionalSayingAlmanacReuse.json")["records"]
    contexts_catalog = read("discover/traditionalSayingContexts.json")
    context_rows = contexts_catalog["records"]
    contexts = {item["proverbId"]: item for item in context_rows}
    descriptor_ids = [item["proverbId"] for item in descriptors]
    if len(contexts) != len(context_rows) or set(contexts) != set(descriptor_ids):
        raise ValueError("Il catalogo dei contesti non corrisponde esattamente ai proverbi riusati")
    context_approved = (contexts_catalog.get("review") or {}).get("it") == "approved" and (
        contexts_catalog.get("review") or {}).get("fur") == "approved"
    for descriptor in descriptors:
        proverb = proverbs[descriptor["proverbId"]]
        context = contexts[descriptor["proverbId"]]
        review = proverb.get("editorialReview") or {}
        ready = review.get("it") == review.get("fur") == "approved"
        add(surface="Scopri", kind="reused_saying",
            record_id=f"saying-almanac-{proverb['id']}", ready=ready,
            title={"it": proverb.get("it"), "fur": proverb.get("fur")},
            body=context.get("summary") if context_approved else None,
            source=proverb.get("source"),
            it_status=review.get("it"), fur_status=review.get("fur"),
            path="discover/traditionalSayingAlmanacReuse.json + discover/traditionalSayingContexts.json",
            flags=("no_scopri_context" if ready and (
                not context_approved or not localized(context.get("summary"), "it")
                or not localized(context.get("summary"), "fur")) else "",))

    for month, tips in read("almanac/earthTips.json").items():
        for index, tip in enumerate(tips):
            tip_review = tip.get("editorialReview") or {}
            add(surface="Scopri/Almanacco", kind="earth_tip",
                record_id=f"{month}:{index + 1}", ready=True,
                title={"it": "Consiglio della terra", "fur": "Consei de tiere"},
                body=tip, source=tip.get("source"),
                it_status=tip_review.get("it"),
                fur_status=tip_review.get("fur"),
                path="almanac/earthTips.json",
                flags=("earth_tip_review_open" if not (
                    tip_review.get("it") == "approved"
                    and tip_review.get("fur") == "approved"
                    and tip_review.get("sourceCheckedAt")
                    and source_url(tip.get("source"))
                ) else "",))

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
    hard_flags = {"internal_editorial_copy", "unexpected_script",
                  "no_scopri_context", "it_not_approved",
                  "why_source_review_open", "why_not_scheduled",
                  "missing_title", "missing_body", "missing_source_metadata",
                  "earth_tip_review_open"}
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
