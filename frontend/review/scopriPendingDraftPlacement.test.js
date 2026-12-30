import { describe, expect, it } from "vitest";

import { buildDiscoverViewModel } from "../src/features/discover/discoverViewModel";
import drafts from "./scopriNewMaterialDrafts.json";
import {
  baseDiscoverRecords, getPendingDraftTrialRecords, makeReviewScenarioRecord,
} from "./scopriSeasonalScenario";

const location = { city: "Pordenone", province: "Pordenone", region: "Friuli Venezia Giulia" };
const rain = drafts.find((record) => record.id === "review-july-rain-ritual");
const george = drafts.find((record) => record.id === "review-george-mark");
const coderno = drafts.find((record) => record.id === "review-july-carved-harvest");

function selection(records, section, language = "it") {
  const rows = [];
  for (const year of [2026, 2027]) {
    for (let utc = Date.UTC(year, 0, 1, 12); new Date(utc).getUTCFullYear() === year; utc += 86400000) {
      const date = new Date(utc);
      const card = buildDiscoverViewModel({ today: date, location, language, sourceRecords: records })
        .sections.find((entry) => entry.id === section)?.cards[0];
      rows.push({ date: date.toISOString().slice(0, 10), id: card?.id, text: card?.text,
        rank: card?.temporalRank });
    }
  }
  return rows;
}

function countRuns(rows, id) {
  let runs = 0;
  let longest = 0;
  let current = 0;
  for (const row of rows) {
    if (row.id === id) {
      current += 1;
      longest = Math.max(longest, current);
    } else if (current) {
      runs += 1;
      current = 0;
    }
  }
  if (current) runs += 1;
  return { appearances: rows.filter((row) => row.id === id).length, runs, longest };
}

describe("Scopri pending source placement", () => {
  it("uses documented rain-period boundaries without repeating the ritual for weeks", () => {
    const baselineRitual = selection(baseDiscoverRecords, "rituals");
    const ritualRange = selection([
      ...baseDiscoverRecords,
      makeReviewScenarioRecord(rain, { dateRanges: ["07-16..08-15"], sectionId: "rituals" }),
    ], "rituals");
    const ritualBoundaries = selection(getPendingDraftTrialRecords(rain), "rituals");
    const ritualFur = selection(getPendingDraftTrialRecords(rain), "rituals", "fur");
    const rangeResult = countRuns(ritualRange, rain.id);
    const boundaryResult = countRuns(ritualBoundaries, rain.id);
    expect(rain.calendarProposal).toEqual({ dateAnchors: ["07-16", "08-15"],
      recurrence: "fixed_dates", sectionId: "rituals" });
    expect(rangeResult).toEqual({ appearances: 58, runs: 6, longest: 15 });
    expect(boundaryResult).toEqual({ appearances: 4, runs: 4, longest: 1 });
    expect(ritualBoundaries.filter((row) => row.id === rain.id).map((row) => row.date)).toEqual([
      "2026-07-16", "2026-08-15", "2027-07-16", "2027-08-15",
    ]);
    expect(ritualBoundaries.map((row) => row.id)).toEqual(ritualFur.map((row) => row.id));
    expect(ritualBoundaries.filter((row) => row.id === rain.id)
      .every((row) => row.text === rain.text.it)).toBe(true);
    expect(ritualFur.filter((row) => row.id === rain.id)
      .every((row) => row.text === rain.text.fur)).toBe(true);
    expect(ritualBoundaries.every((row, index) => !row.id || row.id !== rain.id
      || !baselineRitual[index].id)).toBe(true);
    expect(baselineRitual.every((row, index) => !row.id || row.id === ritualBoundaries[index].id)).toBe(true);
    expect(baseDiscoverRecords.some((record) => record.id === rain.id)).toBe(false);
  }, 30000);

  it("checks a San Giorgio replacement on April 23 without duplicating April 25", () => {
    const baselineArchive = selection(baseDiscoverRecords, "archive");
    const replacementRecords = getPendingDraftTrialRecords(george);
    const archive = selection(replacementRecords, "archive");
    const archiveFur = selection(replacementRecords, "archive", "fur");
    const ritual = selection(replacementRecords, "rituals");
    expect(george.calendarProposal).toEqual({ dateAnchors: ["04-23"],
      recurrence: "fixed_date", sectionId: "archive" });
    expect(countRuns(archive, george.id)).toEqual({ appearances: 2, runs: 2, longest: 1 });
    expect(archive.map((row) => row.id)).toEqual(archiveFur.map((row) => row.id));
    expect(archive.every((row, index) => row.id && row.text && archiveFur[index].text)).toBe(true);
    expect(archive.filter((row) => row.date.endsWith("04-23")).every((row) => row.id === george.id)).toBe(true);
    expect(archive.filter((row) => row.date.endsWith("04-25")).every((row) => row.id !== george.id)).toBe(true);
    expect(ritual.filter((row) => row.date.endsWith("04-25"))
      .every((row) => row.id === "institutional-ritual-matajur-rogazione-maggiore")).toBe(true);
    expect(baselineArchive.filter((row) => row.date.endsWith("04-23"))
      .every((row) => row.id === george.replacesCandidateId)).toBe(true);
  }, 30000);

  it("checks the three proposals together against the branch catalog", () => {
    const records = [
      ...getPendingDraftTrialRecords(george),
      makeReviewScenarioRecord(rain, rain.calendarProposal),
      makeReviewScenarioRecord(coderno, coderno.calendarProposal),
    ];
    const baseline = selection(baseDiscoverRecords, "archive");
    const combined = selection(records, "archive");
    const combinedFur = selection(records, "archive", "fur");
    const combinedRitual = selection(records, "rituals");
    const combinedRitualFur = selection(records, "rituals", "fur");
    const currentIds = new Set(baseline.map((row) => row.id));
    const combinedIds = new Set(combined.map((row) => row.id));
    const lostIds = [...currentIds].filter((id) => id !== george.replacesCandidateId && !combinedIds.has(id));
    const protectedChanges = combined.filter((row, index) => baseline[index].rank < 2
      && baseline[index].id !== george.replacesCandidateId && row.id !== baseline[index].id);
    expect(countRuns(combined, coderno.id)).toEqual({ appearances: 6, runs: 6, longest: 1 });
    expect(countRuns(combinedRitual, rain.id)).toEqual({ appearances: 4, runs: 4, longest: 1 });
    expect(countRuns(combined, george.id)).toEqual({ appearances: 2, runs: 2, longest: 1 });
    expect(countRuns(baseline, george.replacesCandidateId)).toEqual({ appearances: 2, runs: 2, longest: 1 });
    expect(combined.map((row) => row.id)).toEqual(combinedFur.map((row) => row.id));
    expect(combinedRitual.map((row) => row.id)).toEqual(combinedRitualFur.map((row) => row.id));
    expect(combined.every((row, index) => row.id && row.text && combinedFur[index].text)).toBe(true);
    expect(combinedRitual.filter((row) => row.id === rain.id))
      .toHaveLength(4);
    expect(lostIds).toEqual([]);
    expect(protectedChanges).toEqual([]);
    expect(combined.filter((row) => row.date.endsWith("04-25"))
      .every((row) => row.id !== george.id)).toBe(true);
  }, 30000);
});
