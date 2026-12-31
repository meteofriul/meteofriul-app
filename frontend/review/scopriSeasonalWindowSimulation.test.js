import { describe, expect, it } from "vitest";

import { buildDiscoverViewModel } from "../src/features/discover/discoverViewModel";
import { getMajPreviousWindowRecords, getMajWeekendDates, getMajWeekendReviewRecords } from "./scopriMajWeekendScenario";
import drafts from "./scopriNewMaterialDrafts.json";
import {
  baseDiscoverRecords, beforeClautDiscoverRecords, beforeFarraDiscoverRecords, beforeMagredisDiscoverRecords,
  beforeSanGiuseppeDiscoverRecords, beforeSeptemberDiscoverRecords, clautArchive, expandedDiscoverRecords, farraArchive,
  hayTrialDiscoverRecords, julyDraft,
  magredisArchive, makeReviewScenarioRecord, marchEarlyTrialDiscoverRecords, proposedDiscoverRecords, sanGiuseppeArchive,
  septemberArchive,
} from "./scopriSeasonalScenario";

const location = { city: "Pordenone", province: "Pordenone", region: "Friuli Venezia Giulia" };
const magredisFullMonth = { ...magredisArchive, dateRanges: ["03-01..03-31"] };
const septemberMonthOnly = { ...septemberArchive, dateRanges: [], months: [9], recurrence: "seasonal" };
const clautSourceRange = { ...clautArchive, dateRanges: ["07-10..08-20"] };

const scenarios = {
  baseline: beforeFarraDiscoverRecords,
  aprilOnly: beforeMagredisDiscoverRecords,
  magredisOnly: beforeSanGiuseppeDiscoverRecords,
  sanGiuseppeOnly: beforeSeptemberDiscoverRecords,
  sanGiuseppeDateOnly: [...beforeSanGiuseppeDiscoverRecords, { ...sanGiuseppeArchive, dateRanges: [], dateAnchors: ["03-19"] }],
  magredisFullMonthOnly: [...beforeMagredisDiscoverRecords, magredisFullMonth],
  calendar: [
    ...beforeFarraDiscoverRecords,
    { ...sanGiuseppeArchive, dateAnchors: ["03-19"], dateRanges: [], months: [3], recurrence: "seasonal" },
    septemberMonthOnly,
  ],
  proposed: proposedDiscoverRecords,
  expanded: expandedDiscoverRecords,
  hayTrial: hayTrialDiscoverRecords,
  marchEarlyTrial: marchEarlyTrialDiscoverRecords,
  mayPreviousWindowTrial: getMajPreviousWindowRecords(),
  maySundayTrial: marchEarlyTrialDiscoverRecords.map((record) => record.id === "institutional-archive-maj-lucinico"
    ? { ...record, dateRanges: [], nthWeekdayDates: [{ month: 5, weekday: 0, ordinal: 1 }],
      relativeNthWeekdayDates: [] }
    : record),
  mayWeekendTrial: getMajWeekendReviewRecords,
  marchFullMonthTrial: [...hayTrialDiscoverRecords, magredisFullMonth],
  haySourceRange: [...expandedDiscoverRecords, clautSourceRange],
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
      return [year, { magredis: entries.filter((row) => row.id === magredisArchive.id).length,
        ostermann: entries.filter((row) => row.id === "ost-0027-marzo-aprile-annata").length }];
    })),
    april: { adjacent: adjacent("04"), ids: Object.entries(Object.groupBy(byMonth("04"), (row) => row.id))
      .map(([id, entries]) => [id, entries.length]).sort((a, b) => b[1] - a[1]).slice(0, 5) },
    july: { adjacent: adjacent("07"), ids: Object.entries(Object.groupBy(byMonth("07"), (row) => row.id))
      .map(([id, entries]) => [id, entries.length]).sort((a, b) => b[1] - a[1]).slice(0, 5) },
    august: { adjacent: adjacent("08") },
    september: { adjacent: adjacent("09"), ids: Object.entries(Object.groupBy(byMonth("09"), (row) => row.id))
      .map(([id, entries]) => [id, entries.length]).sort((a, b) => b[1] - a[1]).slice(0, 5) },
    newDays: { march: rows.filter((row) => row.id === sanGiuseppeArchive.id).length,
      september: rows.filter((row) => row.id === septemberArchive.id).length,
      april: rows.filter((row) => row.id === farraArchive.id).length,
      july: rows.filter((row) => row.id === julyDraft.id).length,
      hay: rows.filter((row) => row.id === clautArchive.id).length,
      marchEarly: rows.filter((row) => row.id === magredisArchive.id).length },
    sampleNewDates: { march: rows.filter((row) => row.id === sanGiuseppeArchive.id).slice(0, 3).map((row) => row.date),
      september: rows.filter((row) => row.id === septemberArchive.id).slice(0, 3).map((row) => row.date),
      april: rows.filter((row) => row.id === farraArchive.id).slice(0, 3).map((row) => row.date),
      july: rows.filter((row) => row.id === julyDraft.id).slice(0, 3).map((row) => row.date),
      hay: rows.filter((row) => row.id === clautArchive.id).slice(0, 3).map((row) => row.date),
      marchEarly: rows.filter((row) => row.id === magredisArchive.id).slice(0, 3).map((row) => row.date) },
    march19: rows.filter((row) => row.date.endsWith("03-19")).map((row) => row.id),
  };
}

describe("Scopri sourced seasonal window research", () => {
  it("checks the archive additions and compares the remaining scenarios", () => {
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
      for (const [language, rows] of [["it", itRows], ["fur", furRows]]) {
        for (const archiveRecord of [farraArchive, magredisArchive, sanGiuseppeArchive, septemberArchive, clautArchive]) {
          expect(rows.filter((row) => row.id === archiveRecord.id)
            .every((row) => row.text === archiveRecord.text[language])).toBe(true);
        }
      }
      scenarioRows[name] = itRows;
      results[name] = { ...summarize(itRows), changedExactOrMovable: itRows.filter((row, index) => (
        baselineRows[index].rank < 2 && baselineRows[index].id !== row.id
      )).length };
    }
    const aprilOnlyRows = scenarioRows.aprilOnly;
    const aprilChanges = aprilOnlyRows.filter((row, index) => row.id !== baselineRows[index].id);
    for (const archiveRecord of [farraArchive, magredisArchive, sanGiuseppeArchive, septemberArchive, clautArchive]) {
      expect(archiveRecord.languageStatus).toEqual({ it: "approved", fur: "approved" });
      expect(baseDiscoverRecords.filter((record) => record.candidateId === archiveRecord.candidateId)).toEqual([archiveRecord]);
    }
    const pendingIds = new Set(drafts.map((draft) => draft.id));
    expect(baseDiscoverRecords.some((record) => pendingIds.has(record.id) || pendingIds.has(record.candidateId)))
      .toBe(false);
    expect(results.baseline.newDays.april).toBe(0);
    expect(results.aprilOnly.changedExactOrMovable).toBe(0);
    expect(aprilChanges.every((row) => row.date.slice(5, 7) === "04")).toBe(true);
    expect(results.aprilOnly.april.adjacent).toBeLessThan(results.baseline.april.adjacent);
    const aprilDates = aprilOnlyRows.filter((row) => row.id === farraArchive.id).map((row) => row.date);
    expect(new Set(aprilDates.map((date) => date.slice(0, 4)))).toEqual(new Set(["2026", "2027"]));
    const aprilOnlyIds = new Set(aprilOnlyRows.map((row) => row.id));
    expect(baselineRows.every((row) => aprilOnlyIds.has(row.id))).toBe(true);
    console.info(JSON.stringify({ aprilOnlyComparison: {
      changedDays: aprilChanges.length,
      aprilDates,
      baseline: { adjacent: results.baseline.april.adjacent, thinWindows: results.baseline.thinWindows },
      aprilOnly: { adjacent: results.aprilOnly.april.adjacent, thinWindows: results.aprilOnly.thinWindows },
    } }));
    const magredisOnlyRows = scenarioRows.magredisOnly;
    const marchChanges = magredisOnlyRows.filter((row, index) => row.id !== aprilOnlyRows[index].id);
    expect(marchChanges.length).toBeGreaterThan(0);
    expect(marchChanges.every((row) => row.date.slice(5) >= "03-01" && row.date.slice(5) <= "03-18")).toBe(true);
    expect(results.magredisOnly.changedExactOrMovable).toBe(0);
    expect(results.magredisOnly.march.adjacent).toBeLessThan(results.aprilOnly.march.adjacent);
    expect(results.magredisOnly.thinWindows).toBeLessThan(results.aprilOnly.thinWindows);
    expect(results.magredisOnly.earlyMarch[2026].magredis).toBeGreaterThan(0);
    expect(results.magredisOnly.earlyMarch[2027].magredis).toBeGreaterThan(0);
    const magredisOnlyIds = new Set(magredisOnlyRows.map((row) => row.id));
    expect(aprilOnlyRows.every((row) => magredisOnlyIds.has(row.id))).toBe(true);
    console.info(JSON.stringify({ magredisOnlyComparison: {
      changedDays: marchChanges.length,
      exampleDate: marchChanges.find((row) => row.id === magredisArchive.id)?.date,
      current: { earlyMarch: results.aprilOnly.earlyMarch, adjacent: results.aprilOnly.march.adjacent,
        thinWindows: results.aprilOnly.thinWindows, thinWindowsByMonth: results.aprilOnly.thinWindowsByMonth },
      trial: { earlyMarch: results.magredisOnly.earlyMarch, adjacent: results.magredisOnly.march.adjacent,
        thinWindows: results.magredisOnly.thinWindows, thinWindowsByMonth: results.magredisOnly.thinWindowsByMonth },
    } }));
    console.info(JSON.stringify({ magredisWindowComparison: Object.fromEntries(
      ["aprilOnly", "magredisOnly", "magredisFullMonthOnly", "marchEarlyTrial", "marchFullMonthTrial"].map((name) => [name, {
        march: results[name].march,
        magredis: results[name].newDays.marchEarly,
        sanGiuseppe: results[name].newDays.march,
        thinMarch: results[name].thinWindowsByMonth.find(([month]) => month === "03")?.[1] || 0,
      }]),
    ) }));
    const sanGiuseppeRows = scenarioRows.sanGiuseppeOnly;
    const lateMarchChanges = sanGiuseppeRows.filter((row, index) => row.id !== magredisOnlyRows[index].id);
    const sanGiuseppeDates = sanGiuseppeRows.filter((row) => row.id === sanGiuseppeArchive.id).map((row) => row.date);
    const sanGiuseppeIds = new Set(sanGiuseppeRows.map((row) => row.id));
    expect(new Set(sanGiuseppeDates.map((date) => date.slice(0, 4)))).toEqual(new Set(["2026", "2027"]));
    expect(lateMarchChanges.every((row) => row.date.slice(5) >= "03-19" && row.date.slice(5) <= "03-31")).toBe(true);
    expect(magredisOnlyRows.every((row) => sanGiuseppeIds.has(row.id))).toBe(true);
    expect(results.sanGiuseppeOnly.changedExactOrMovable).toBe(0);
    expect(results.sanGiuseppeOnly.march.adjacent).toBeLessThan(results.magredisOnly.march.adjacent);
    expect(results.sanGiuseppeOnly.thinWindows).toBeLessThan(results.sanGiuseppeDateOnly.thinWindows);
    console.info(JSON.stringify({ sanGiuseppeComparison: {
      changedDays: lateMarchChanges.length,
      sanGiuseppeDates,
      scenarios: Object.fromEntries(["magredisOnly", "sanGiuseppeDateOnly", "sanGiuseppeOnly"].map((name) => [name, {
        march: results[name].march,
        thinMarch: results[name].thinWindowsByMonth.find(([month]) => month === "03")?.[1] || 0,
        thinWindows: results[name].thinWindows,
        march19: results[name].march19,
      }])),
    } }));
    expect(results.proposed.changedExactOrMovable).toBe(0);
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
    expect(scenarioRows.marchEarlyTrial.filter((row) => row.id === magredisArchive.id)
      .every((row) => row.date.slice(5) <= "03-18" && row.date.slice(5) >= "03-01")).toBe(true);
    expect([...new Set(scenarioRows.hayTrial.map((row) => row.id))]
      .filter((id) => !scenarioRows.marchEarlyTrial.some((row) => row.id === id))).toEqual([]);
    expect(results.marchFullMonthTrial.changedExactOrMovable).toBe(0);
    expect(results.marchFullMonthTrial.newDays.march).toBeLessThan(results.marchEarlyTrial.newDays.march);
    const sundayMajDates = scenarioRows.maySundayTrial.filter((row) => row.id === "institutional-archive-maj-lucinico")
      .map((row) => row.date);
    expect(sundayMajDates).toEqual(["2026-05-03", "2027-05-02"]);
    const weekendMajDates = scenarioRows.mayWeekendTrial.filter((row) => row.id === "institutional-archive-maj-lucinico")
      .map((row) => row.date);
    expect(weekendMajDates).toEqual(["2026-05-02", "2026-05-03", "2027-05-01", "2027-05-02"]);
    const previousMajDates = scenarioRows.mayPreviousWindowTrial
      .filter((row) => row.id === "institutional-archive-maj-lucinico").map((row) => row.date);
    expect(previousMajDates).toHaveLength(9);
    expect(previousMajDates).not.toContain("2026-05-03");
    expect(previousMajDates).not.toContain("2027-05-02");
    expect(results.mayPreviousWindowTrial.thinWindows).toBe(1);
    expect(results.mayWeekendTrial.thinWindows).toBe(0);
    expect(results.mayWeekendTrial.thinWindows).toBeLessThan(results.mayPreviousWindowTrial.thinWindows);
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
      previous: { thinWindows: results.mayPreviousWindowTrial.thinWindows,
        adjacent: results.mayPreviousWindowTrial.adjacent, majDates: previousMajDates },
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
  }, 90000);

  it("adds September variety in the catalog before Claut and preserves exact and movable dates", () => {
    const baseline = simulate(beforeSeptemberDiscoverRecords, "it");
    const active = simulate(beforeClautDiscoverRecords, "it");
    const activeFur = simulate(beforeClautDiscoverRecords, "fur");
    const activeIds = new Set(active.map((row) => row.id));
    const changed = active.filter((row, index) => row.id !== baseline[index].id);
    expect(active).toHaveLength(730);
    expect(active.map((row) => row.id)).toEqual(activeFur.map((row) => row.id));
    expect(active.every((row, index) => row.id && row.text && activeFur[index].text)).toBe(true);
    expect(baseline.every((row, index) => row.rank >= 2 || row.id === active[index].id)).toBe(true);
    expect(baseline.every((row) => activeIds.has(row.id))).toBe(true);
    expect(changed.length).toBeGreaterThan(0);
    expect(changed.every((row) => row.date.slice(5, 7) === "09")).toBe(true);

    const dates = active.flatMap((row, index) => {
      if (row.id !== septemberArchive.id) return [];
      expect(row.text).toBe(septemberArchive.text.it);
      expect(activeFur[index].text).toBe(septemberArchive.text.fur);
      return [row.date];
    });
    expect(new Set(dates.map((date) => date.slice(0, 4)))).toEqual(new Set(["2026", "2027"]));
    const variants = {
      baseline,
      monthOnly: simulate([...beforeSeptemberDiscoverRecords, septemberMonthOnly], "it"),
      secondHalf: simulate([...beforeSeptemberDiscoverRecords, {
        ...septemberArchive, dateRanges: ["09-16..09-30"],
      }], "it"),
      active,
    };
    const comparison = Object.fromEntries(Object.entries(variants).map(([name, rows]) => {
      const result = summarize(rows);
      return [name, {
        appearances: result.newDays.september,
        adjacent: result.september.adjacent,
        thinSeptember: result.thinWindowsByMonth.find(([month]) => month === "09")?.[1] ?? 0,
        thinBiennium: result.thinWindows,
        distinctBiennium: result.distinct,
      }];
    }));
    for (const alternative of [comparison.baseline, comparison.monthOnly, comparison.secondHalf]) {
      expect(comparison.active.adjacent).toBeLessThan(alternative.adjacent);
      expect(comparison.active.thinSeptember).toBeLessThan(alternative.thinSeptember);
    }
    console.info(JSON.stringify({ septemberComparison: comparison, changedDays: changed.length, dates }));
  }, 30000);

  it("replays the Claut introduction without losing other stories or protected dates", () => {
    const baseline = simulate(beforeClautDiscoverRecords, "it");
    const active = simulate(baseDiscoverRecords, "it");
    const activeFur = simulate(baseDiscoverRecords, "fur");
    const activeIds = new Set(active.map((row) => row.id));
    expect(active).toHaveLength(730);
    expect(active.map((row) => row.id)).toEqual(activeFur.map((row) => row.id));
    expect(active.every((row, index) => row.id && row.text && activeFur[index].text)).toBe(true);
    expect(baseline.every((row, index) => row.rank >= 2 || row.id === active[index].id)).toBe(true);
    expect(baseline.every((row) => activeIds.has(row.id))).toBe(true);

    const dates = active.flatMap((row, index) => {
      const monthDay = row.date.slice(5);
      if (monthDay < "07-21" || monthDay > "08-10") expect(row.id).toBe(baseline[index].id);
      if (row.id !== clautArchive.id) return [];
      expect(row.text).toBe(clautArchive.text.it);
      expect(activeFur[index].text).toBe(clautArchive.text.fur);
      return [row.date];
    });
    for (const year of [2026, 2027]) {
      expect(dates.some((date) => date.startsWith(`${year}-07`))).toBe(true);
      expect(dates.some((date) => date.startsWith(`${year}-08`))).toBe(true);
    }

    const variants = {
      baseline,
      documented: simulate([...beforeClautDiscoverRecords, clautSourceRange], "it"),
      originalProposal: simulate([...beforeClautDiscoverRecords, { ...clautArchive, dateRanges: ["07-21..08-20"] }], "it"),
      julyOnly: simulate([...beforeClautDiscoverRecords, { ...clautArchive, dateRanges: ["07-21..07-31"] }], "it"),
      active,
    };
    const comparison = Object.fromEntries(Object.entries(variants).map(([name, rows]) => {
      const result = summarize(rows);
      const thin = Object.fromEntries(result.thinWindowsByMonth);
      return [name, {
        appearances: result.newDays.hay,
        adjacentJuly: result.july.adjacent,
        adjacentAugust: result.august.adjacent,
        thinJuly: thin["07"] ?? 0,
        thinAugust: thin["08"] ?? 0,
        thinBiennium: result.thinWindows,
        distinctBiennium: result.distinct,
        recentSeven: result.recentSeven,
        canicola: rows.filter((row) => row.id === "ost-0030-canicola-stagione").length,
      }];
    }));
    expect(comparison.active.adjacentJuly).toBeLessThan(comparison.baseline.adjacentJuly);
    expect(comparison.active.thinJuly).toBeLessThan(comparison.documented.thinJuly);
    expect(comparison.active.thinAugust).toBeLessThan(comparison.julyOnly.thinAugust);
    expect(comparison.active.thinBiennium).toBe(comparison.originalProposal.thinBiennium);
    expect(comparison.active.canicola).toBeGreaterThan(comparison.originalProposal.canicola);
    console.info(JSON.stringify({ clautComparison: comparison, dates,
      changedDays: active.filter((row, index) => row.id !== baseline[index].id).length }));
  }, 30000);

  it("replays Coderno's documented months against a rigid July window", () => {
    const baseline = simulate(baseDiscoverRecords, "it");
    const withDraft = (calendar) => [
      ...baseDiscoverRecords, makeReviewScenarioRecord(julyDraft, calendar),
    ];
    const proposed = simulate(withDraft(julyDraft.calendarProposal), "it");
    const proposedFur = simulate(withDraft(julyDraft.calendarProposal), "fur");
    const julyOnly = simulate(withDraft({ months: [7], recurrence: "seasonal" }), "it");
    const rigid = simulate(withDraft({ dateRanges: ["07-01..07-20"], recurrence: "date_range" }), "it");
    const dates = (rows) => rows.filter((row) => row.id === julyDraft.id).map((row) => row.date);
    expect(julyDraft.languageStatus).toEqual({ it: "approved", fur: "approved" });
    expect(julyDraft.reviewStage).toBe("promoted");
    expect(baseDiscoverRecords.some((record) => record.id === julyDraft.id)).toBe(false);
    expect(julyDraft.calendarProposal.months).toEqual([6, 7]);
    expect(dates(julyOnly)).toHaveLength(2);
    expect(dates(proposed)).toEqual([
      "2026-06-04", "2026-06-28", "2026-07-23",
      "2027-06-03", "2027-06-27", "2027-07-22",
    ]);
    expect(proposed.map((row) => row.id)).toEqual(proposedFur.map((row) => row.id));
    expect(proposed.every((row, index) => row.text && proposedFur[index].text)).toBe(true);
    expect(baseline.every((row, index) => row.rank >= 2 || row.id === proposed[index].id)).toBe(true);
    const proposedIds = new Set(proposed.map((row) => row.id));
    expect(baseline.every((row) => proposedIds.has(row.id))).toBe(true);
    expect(summarize(proposed).july.adjacent).toBe(0);
    expect(summarize(proposed).thinWindows).toBe(0);
    expect(summarize(rigid).july.adjacent).toBeGreaterThan(0);
    expect(summarize(rigid).thinWindows).toBeGreaterThan(0);
  }, 30000);
});
