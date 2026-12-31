import { describe, expect, it } from "vitest";

import { buildDiscoverViewModel } from "../src/features/discover/discoverViewModel";
import { getDiscoverTemporalRank } from "../src/domain/discover/discoverTemporalSelection";
import { beforeMagredisDiscoverRecords, hayTrialDiscoverRecords, sanGiuseppeArchive } from "./scopriSeasonalScenario";

const location = { city: "Pordenone", province: "Pordenone", region: "Friuli Venezia Giulia" };

function marchRows(sourceRecords, year, language) {
  return Array.from({ length: 37 }, (_, index) => {
    const date = new Date(Date.UTC(year, 2, index + 1, 12));
    const card = buildDiscoverViewModel({ today: date, location, language, sourceRecords })
      .sections.find(section => section.id === "archive")?.cards[0];
    return { date: date.toISOString().slice(0, 10), id: card?.id, text: card?.text, rank: card?.temporalRank };
  });
}

function summarize(rows) {
  const march = rows.slice(0, 31);
  const counts = entries => Object.entries(Object.groupBy(entries, row => row.id))
    .map(([id, selected]) => [id, selected.length]).sort((a, b) => b[1] - a[1]);
  return {
    adjacent: march.filter((row, index) => index > 0 && row.id === march[index - 1].id).length,
    thinWindows: march.filter((_, index) => new Set(rows.slice(index, index + 7).map(row => row.id)).size <= 3).length,
    days1to18: counts(march.slice(0, 18)).slice(0, 4),
    days19to31: counts(march.slice(18)).slice(0, 4),
    selectedSanGiuseppe: march.filter(row => row.id === sanGiuseppeArchive.id).map(row => row.date),
  };
}

const monthlyMarchTrialRecords = hayTrialDiscoverRecords.map(record => (
  record.id === "ost-0027-marzo-aprile-annata"
    ? { ...record, recurrence: "seasonal", dateRanges: [], months: [3, 4] }
    : record
));

function wholeYearRows(sourceRecords, language) {
  const rows = [];
  for (const year of [2026, 2027]) {
    for (let utc = Date.UTC(year, 0, 1, 12); new Date(utc).getUTCFullYear() === year; utc += 86400000) {
      const date = new Date(utc);
      const card = buildDiscoverViewModel({ today: date, location, language, sourceRecords })
        .sections.find(section => section.id === "archive")?.cards[0];
      rows.push({ date: date.toISOString().slice(0, 10), id: card?.id, text: card?.text, rank: card?.temporalRank });
    }
  }
  return rows;
}

function summarizeYearRows(rows) {
  const counts = Object.entries(Object.groupBy(rows, row => row.id))
    .map(([id, selected]) => [id, selected.length]);
  const thinByMonth = Object.entries(Object.groupBy(rows.slice(0, -6).filter((row, index) => (
    new Set(rows.slice(index, index + 7).map(item => item.id)).size <= 3
  )), row => row.date.slice(5, 7))).map(([month, selected]) => [month, selected.length]);
  return {
    distinct: counts.length,
    adjacent: rows.filter((row, index) => index > 0 && row.id === rows[index - 1].id).length,
    recentSeven: rows.filter((row, index) => rows.slice(Math.max(0, index - 7), index)
      .some(previous => previous.id === row.id)).length,
    thinByMonth,
    ostermannMarch: rows.filter(row => row.date.slice(5, 7) === "03"
      && row.id === "ost-0027-marzo-aprile-annata").length,
    ostermannApril: rows.filter(row => row.date.slice(5, 7) === "04"
      && row.id === "ost-0027-marzo-aprile-annata").length,
    sanGiuseppe: rows.filter(row => row.id === sanGiuseppeArchive.id).length,
    ids: counts.map(([id]) => id),
  };
}

describe("Scopri March archive rotation", () => {
  it("locates the remaining repetition without changing the catalog", () => {
    const results = {};
    for (const [name, sourceRecords] of Object.entries({ beforeMagredis: beforeMagredisDiscoverRecords, trial: hayTrialDiscoverRecords })) {
      results[name] = {};
      for (const year of [2026, 2027]) {
        const itRows = marchRows(sourceRecords, year, "it");
        const furRows = marchRows(sourceRecords, year, "fur");
        expect(itRows.every(row => row.id && row.text)).toBe(true);
        expect(itRows.map(row => row.id)).toEqual(furRows.map(row => row.id));
        results[name][year] = summarize(itRows);
      }
    }
    const rankTwoOnMarch10 = hayTrialDiscoverRecords
      .filter(record => record.section !== "riti_credenze_popolari"
        && getDiscoverTemporalRank(record, "2026-03-10") === 2)
      .map(record => record.id);
    expect(rankTwoOnMarch10).toContain("ost-0027-marzo-aprile-annata");
    expect(rankTwoOnMarch10).not.toContain(sanGiuseppeArchive.id);
    expect(results.trial[2026].thinWindows + results.trial[2027].thinWindows)
      .toBeLessThan(results.beforeMagredis[2026].thinWindows + results.beforeMagredis[2027].thinWindows);
    console.info(JSON.stringify({ results, rankTwoOnMarch10 }));
  });

  it("compares a review-only monthly rank for the broad March–April story", () => {
    const current = wholeYearRows(hayTrialDiscoverRecords, "it");
    const trial = wholeYearRows(monthlyMarchTrialRecords, "it");
    const trialFur = wholeYearRows(monthlyMarchTrialRecords, "fur");
    expect(trial.every(row => row.id && row.text)).toBe(true);
    expect(trial.map(row => row.id)).toEqual(trialFur.map(row => row.id));
    const exactOrMovableChanges = trial.filter((row, index) => current[index].rank < 2
      && row.id !== current[index].id).length;
    expect(exactOrMovableChanges).toBe(0);
    const currentSummary = summarizeYearRows(current);
    const trialSummary = summarizeYearRows(trial);
    const { ids: currentIds, ...currentMetrics } = currentSummary;
    const { ids: trialIds, ...trialMetrics } = trialSummary;
    console.info(JSON.stringify({ current: currentMetrics, trial: trialMetrics,
      noLongerSelected: currentIds.filter(id => !trialIds.includes(id)),
      newlySelected: trialIds.filter(id => !currentIds.includes(id)),
      exactOrMovableChanges }));
  }, 30000);
});
