import { describe, expect, it } from "vitest";

import { buildDiscoverViewModel } from "../src/features/discover/discoverViewModel";
import { getMajWeekendDates, getMajWeekendReviewRecords } from "./scopriMajWeekendScenario";
import {
  aprilDraft, baseDiscoverRecords, expandedDiscoverRecords, hayDraft, hayTrialDiscoverRecords, julyDraft,
  makeReviewScenarioRecord, marchDraft, marchEarlyDraft, marchEarlyTrialDiscoverRecords,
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
  expanded: expandedDiscoverRecords,
  hayTrial: hayTrialDiscoverRecords,
  marchEarlyTrial: marchEarlyTrialDiscoverRecords,
  maySundayTrial: marchEarlyTrialDiscoverRecords.map((record) => record.id === "institutional-archive-maj-lucinico"
    ? { ...record, dateRanges: [], nthWeekdayDates: [{ month: 5, weekday: 0, ordinal: 1 }] }
    : record),
  mayWeekendTrial: getMajWeekendReviewRecords,
  marchFullMonthTrial: [
    ...hayTrialDiscoverRecords,
    makeReviewScenarioRecord(marchEarlyDraft, { dateRanges: ["03-01..03-31"], recurrence: "date_range", sectionId: "archive" }),
  ],
  haySourceRange: [
    ...expandedDiscoverRecords,
    makeReviewScenarioRecord(hayDraft, { dateRanges: ["07-10..08-20"], recurrence: "date_range" }),
  ],
  julyFullRange: [
    ...expandedDiscoverRecords.filter((record) => record.id !== julyDraft.id),
    makeReviewScenarioRecord(julyDraft, { dateRanges: ["07-01..07-31"], recurrence: "date_range" }),
  ],
};

function simulate(sourceRecords, language) {
  const rows = [];
  for (const year of [2026, 2027]) {
    for (let utc = Date.UTC(year, 0, 1, 12); new Date(utc).getUTCFullYear() === year; utc += 86400000) {
      const date = new Date(utc);
      const recordsForDate = typeof sourceRecords === "function" ? sourceRecords(date) : sourceRecords;
      const card = buildDiscoverViewModel({ today: date, location, language, sourceRecords: recordsForDate })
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
    earlyMarch: Object.fromEntries([2026, 2027].map((year) => {
      const entries = rows.filter((row) => row.date >= `${year}-03-01` && row.date <= `${year}-03-18`);
      return [year, { magredis: entries.filter((row) => row.id === marchEarlyDraft.id).length,
        ostermann: entries.filter((row) => row.id === "ost-0027-marzo-aprile-annata").length }];
    })),
    april: { adjacent: adjacent("04"), ids: Object.entries(Object.groupBy(byMonth("04"), (row) => row.id))
      .map(([id, entries]) => [id, entries.length]).sort((a, b) => b[1] - a[1]).slice(0, 5) },
    july: { adjacent: adjacent("07"), ids: Object.entries(Object.groupBy(byMonth("07"), (row) => row.id))
      .map(([id, entries]) => [id, entries.length]).sort((a, b) => b[1] - a[1]).slice(0, 5) },
    september: { adjacent: adjacent("09"), ids: Object.entries(Object.groupBy(byMonth("09"), (row) => row.id))
      .map(([id, entries]) => [id, entries.length]).sort((a, b) => b[1] - a[1]).slice(0, 5) },
    newDays: { march: rows.filter((row) => row.id === marchDraft.id).length,
      september: rows.filter((row) => row.id === septemberDraft.id).length,
      april: rows.filter((row) => row.id === aprilDraft.id).length,
      july: rows.filter((row) => row.id === julyDraft.id).length,
      hay: rows.filter((row) => row.id === hayDraft.id).length,
      marchEarly: rows.filter((row) => row.id === marchEarlyDraft.id).length },
    sampleNewDates: { march: rows.filter((row) => row.id === marchDraft.id).slice(0, 3).map((row) => row.date),
      september: rows.filter((row) => row.id === septemberDraft.id).slice(0, 3).map((row) => row.date),
      april: rows.filter((row) => row.id === aprilDraft.id).slice(0, 3).map((row) => row.date),
      july: rows.filter((row) => row.id === julyDraft.id).slice(0, 3).map((row) => row.date),
      hay: rows.filter((row) => row.id === hayDraft.id).slice(0, 3).map((row) => row.date),
      marchEarly: rows.filter((row) => row.id === marchEarlyDraft.id).slice(0, 3).map((row) => row.date) },
    march19: rows.filter((row) => row.date.endsWith("03-19")).map((row) => row.id),
  };
}

describe("Scopri sourced seasonal window research", () => {
  it("compares source-faithful calendars without changing the catalog", () => {
    const results = {};
    const scenarioRows = {};
    const baselineRows = simulate(scenarios.baseline, "it");
    for (const [name, sourceRecords] of Object.entries(scenarios)) {
      const itRows = name === "baseline" ? baselineRows : simulate(sourceRecords, "it");
      const furRows = simulate(sourceRecords, "fur");
      expect(itRows).toHaveLength(730);
      expect(itRows.map((row) => row.id)).toEqual(furRows.map((row) => row.id));
      expect(itRows.every((row) => row.id && row.text)).toBe(true);
      expect(furRows.every((row) => row.id && row.text)).toBe(true);
      scenarioRows[name] = itRows;
      results[name] = { ...summarize(itRows), changedExactOrMovable: itRows.filter((row, index) => (
        baselineRows[index].rank < 2 && baselineRows[index].id !== row.id
      )).length };
    }
    expect(results.proposed.changedExactOrMovable).toBe(0);
    expect(results.proposed.march19).toEqual(results.baseline.march19);
    expect(results.proposed.adjacent).toBeLessThan(results.baseline.adjacent);
    expect(results.proposed.thinWindows).toBeLessThan(results.baseline.thinWindows);
    expect(results.expanded.changedExactOrMovable).toBe(0);
    expect(results.expanded.newDays.april).toBeGreaterThan(0);
    expect(results.expanded.newDays.july).toBeGreaterThan(0);
    expect(results.expanded.adjacent).toBeLessThan(results.proposed.adjacent);
    expect(results.expanded.recentSeven).toBeLessThan(results.proposed.recentSeven);
    expect(results.expanded.thinWindows).toBeLessThan(results.proposed.thinWindows);
    expect(results.julyFullRange.july.adjacent).toBeGreaterThan(results.expanded.july.adjacent);
    expect(results.hayTrial.changedExactOrMovable).toBe(0);
    expect(results.hayTrial.newDays.hay).toBeGreaterThan(0);
    expect(results.hayTrial.adjacent).toBeLessThan(results.expanded.adjacent);
    expect(results.hayTrial.recentSeven).toBeLessThan(results.expanded.recentSeven);
    expect(results.hayTrial.thinWindows).toBeLessThan(results.expanded.thinWindows);
    expect(results.haySourceRange.recentSeven).toBeGreaterThan(results.hayTrial.recentSeven);
    expect(results.marchEarlyTrial.changedExactOrMovable).toBe(0);
    expect(results.marchEarlyTrial.newDays.marchEarly).toBeGreaterThan(0);
    expect(results.marchEarlyTrial.march.adjacent).toBeLessThan(results.hayTrial.march.adjacent);
    expect(results.marchEarlyTrial.thinWindows).toBeLessThan(results.hayTrial.thinWindows);
    expect(results.marchEarlyTrial.april.ids[0]).toEqual(results.hayTrial.april.ids[0]);
    expect(results.marchEarlyTrial.march19).toEqual(results.hayTrial.march19);
    expect(results.marchEarlyTrial.earlyMarch[2026].magredis).toBeGreaterThan(0);
    expect(results.marchEarlyTrial.earlyMarch[2027].magredis).toBeGreaterThan(0);
    expect(scenarioRows.marchEarlyTrial.filter((row) => row.id === marchEarlyDraft.id)
      .every((row) => row.date.slice(5) <= "03-18" && row.date.slice(5) >= "03-01")).toBe(true);
    expect([...new Set(scenarioRows.hayTrial.map((row) => row.id))]
      .filter((id) => !scenarioRows.marchEarlyTrial.some((row) => row.id === id))).toEqual([]);
    expect(results.marchFullMonthTrial.changedExactOrMovable).toBe(0);
    expect(results.marchFullMonthTrial.newDays.march).toBeLessThan(results.marchEarlyTrial.newDays.march);
    expect(results.marchFullMonthTrial.thinWindows).toBe(results.marchEarlyTrial.thinWindows);
    const sundayMajDates = scenarioRows.maySundayTrial.filter((row) => row.id === "institutional-archive-maj-lucinico")
      .map((row) => row.date);
    expect(sundayMajDates).toEqual(["2026-05-03", "2027-05-02"]);
    const weekendMajDates = scenarioRows.mayWeekendTrial.filter((row) => row.id === "institutional-archive-maj-lucinico")
      .map((row) => row.date);
    expect(weekendMajDates).toEqual(["2026-05-02", "2026-05-03", "2027-05-01", "2027-05-02"]);
    expect(getMajWeekendDates(2033).map((date) => date.toISOString().slice(0, 10)))
      .toEqual(["2033-04-30", "2033-05-01"]);
    for (let year = 2026; year <= 2033; year += 1) {
      for (const date of getMajWeekendDates(year)) {
        const selected = buildDiscoverViewModel({ today: date, location, language: "it",
          sourceRecords: getMajWeekendReviewRecords(date) })
          .sections.find((section) => section.id === "archive")?.cards[0];
        expect(selected?.id).toBe("institutional-archive-maj-lucinico");
      }
    }
    expect(results.mayWeekendTrial.changedExactOrMovable).toBe(0);
    console.info(JSON.stringify({ maySundayComparison: {
      current: { thinWindows: results.marchEarlyTrial.thinWindows,
        adjacent: results.marchEarlyTrial.adjacent,
        majDates: scenarioRows.marchEarlyTrial.filter((row) => row.id === "institutional-archive-maj-lucinico")
          .map((row) => row.date) },
      sunday: { thinWindows: results.maySundayTrial.thinWindows,
        adjacent: results.maySundayTrial.adjacent, majDates: sundayMajDates },
      weekend: { thinWindows: results.mayWeekendTrial.thinWindows,
        adjacent: results.mayWeekendTrial.adjacent, majDates: weekendMajDates },
      changedExactOrMovable: results.maySundayTrial.changedExactOrMovable,
    } }));
    const residualRows = scenarioRows.marchEarlyTrial;
    const thinStarts = residualRows.slice(0, -6).flatMap((row, index) => {
      const week = residualRows.slice(index, index + 7);
      return new Set(week.map((entry) => entry.id)).size <= 3
        ? [{ start: row.date, end: week.at(-1).date, ids: week.map((entry) => entry.id) }] : [];
    });
    const adjacentPairs = residualRows.flatMap((row, index) => (
      index > 0 && row.id === residualRows[index - 1].id
        ? [{ start: residualRows[index - 1].date, end: row.date, id: row.id }] : []
    ));
    const topIds = Object.entries(Object.groupBy(residualRows, (row) => row.id))
      .map(([id, entries]) => [id, entries.length]).sort((a, b) => b[1] - a[1]).slice(0, 12);
    console.info(JSON.stringify({ residualDetail: { thinStarts, adjacentPairs, topIds } }));
    console.info(JSON.stringify({ marchWindowComparison: Object.fromEntries(
      ["hayTrial", "marchEarlyTrial", "marchFullMonthTrial"].map((name) => [name, {
        march: results[name].march, earlyMarch: results[name].earlyMarch,
        thinWindows: results[name].thinWindows, newDays: results[name].newDays,
        march19: results[name].march19,
      }]),
    ) }));
    console.info(JSON.stringify(results));
  }, 60000);
});
