import { describe, expect, it } from "vitest";

import { buildDiscoverViewModel } from "../src/features/discover/discoverViewModel";
import {
  baseDiscoverRecords, makeReviewScenarioRecord, marchDraft,
  proposedDiscoverRecords, septemberDraft,
} from "./scopriSeasonalScenario";

const location = { city: "Pordenone", province: "Pordenone", region: "Friuli Venezia Giulia" };

const scenarios = {
  baseline: baseDiscoverRecords,
  calendar: [
    ...baseDiscoverRecords,
    makeReviewScenarioRecord(marchDraft, { dateAnchors: ["03-19"], months: [3], recurrence: "seasonal" }),
    makeReviewScenarioRecord(septemberDraft, { months: [9], recurrence: "seasonal" }),
  ],
  proposed: proposedDiscoverRecords,
};

function simulate(sourceRecords, language) {
  const rows = [];
  for (const year of [2026, 2027]) {
    for (let utc = Date.UTC(year, 0, 1, 12); new Date(utc).getUTCFullYear() === year; utc += 86400000) {
      const date = new Date(utc);
      const card = buildDiscoverViewModel({ today: date, location, language, sourceRecords })
        .sections.find((section) => section.id === "archive")?.cards[0];
      rows.push({ date: date.toISOString().slice(0, 10), id: card?.id,
        rank: card?.temporalRank, text: card?.text });
    }
  }
  return rows;
}

function summarize(rows) {
  const windows = rows.slice(6).map((_, index) => ({
    month: rows[index].date.slice(5, 7),
    distinct: new Set(rows.slice(index, index + 7).map((row) => row.id)).size,
  }));
  const byMonth = (month) => rows.filter((row) => row.date.slice(5, 7) === month);
  const adjacent = (month) => rows.filter((row, index) => index > 0
    && (!month || row.date.slice(5, 7) === month)
    && row.id === rows[index - 1].id).length;
  return {
    days: rows.length,
    empty: rows.filter((row) => !row.id || !row.text).length,
    distinct: new Set(rows.map((row) => row.id)).size,
    adjacent: adjacent(),
    recentSeven: rows.filter((row, index) => rows.slice(Math.max(0, index - 7), index)
      .some((previous) => previous.id === row.id)).length,
    thinWindows: windows.filter((window) => window.distinct <= 3).length,
    thinWindowsByMonth: Object.entries(Object.groupBy(windows.filter((window) => window.distinct <= 3),
      (window) => window.month)).map(([month, entries]) => [month, entries.length]),
    march: { adjacent: adjacent("03"), ids: Object.entries(Object.groupBy(byMonth("03"), (row) => row.id))
      .map(([id, entries]) => [id, entries.length]).sort((a, b) => b[1] - a[1]).slice(0, 5) },
    september: { adjacent: adjacent("09"), ids: Object.entries(Object.groupBy(byMonth("09"), (row) => row.id))
      .map(([id, entries]) => [id, entries.length]).sort((a, b) => b[1] - a[1]).slice(0, 5) },
    newDays: { march: rows.filter((row) => row.id === marchDraft.id).length,
      september: rows.filter((row) => row.id === septemberDraft.id).length },
    sampleNewDates: { march: rows.filter((row) => row.id === marchDraft.id).slice(0, 3).map((row) => row.date),
      september: rows.filter((row) => row.id === septemberDraft.id).slice(0, 3).map((row) => row.date) },
    march19: rows.filter((row) => row.date.endsWith("03-19")).map((row) => row.id),
  };
}

describe("Scopri sourced seasonal window research", () => {
  it("compares source-faithful calendars without changing the catalog", () => {
    const results = {};
    const baselineRows = simulate(scenarios.baseline, "it");
    for (const [name, sourceRecords] of Object.entries(scenarios)) {
      const itRows = name === "baseline" ? baselineRows : simulate(sourceRecords, "it");
      const furRows = simulate(sourceRecords, "fur");
      expect(itRows).toHaveLength(730);
      expect(itRows.map((row) => row.id)).toEqual(furRows.map((row) => row.id));
      expect(itRows.every((row) => row.id && row.text)).toBe(true);
      expect(furRows.every((row) => row.id && row.text)).toBe(true);
      results[name] = { ...summarize(itRows), changedExactOrMovable: itRows.filter((row, index) => (
        baselineRows[index].rank < 2 && baselineRows[index].id !== row.id
      )).length };
    }
    expect(results.proposed.changedExactOrMovable).toBe(0);
    expect(results.proposed.march19).toEqual(results.baseline.march19);
    expect(results.proposed.adjacent).toBeLessThan(results.baseline.adjacent);
    expect(results.proposed.thinWindows).toBeLessThan(results.baseline.thinWindows);
    console.info(JSON.stringify(results));
  }, 20000);
});
