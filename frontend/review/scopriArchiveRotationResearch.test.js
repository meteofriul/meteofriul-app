import { describe, expect, it } from "vitest";

import { buildDiscoverViewModel } from "../src/features/discover/discoverViewModel";
import tranche04 from "./ostermannFrequentNarrativeDrafts.json";
import tranche05 from "./ostermannFrequentNarrativeDraftsTranche05.json";
import tranche06 from "./ostermannFrequentNarrativeDraftsTranche06.json";
import tranche07 from "./ostermannFrequentNarrativeDraftsTranche07.json";
import tranche08 from "./ostermannFrequentNarrativeDraftsTranche08.json";
import winterCandidates from "./ostermannWinterCandidateDrafts.json";

const location = { city: "Pordenone", province: "Pordenone", region: "Friuli Venezia Giulia" };
const candidateIds = new Set([...tranche04, ...tranche05, ...tranche06, ...tranche07, ...tranche08,
  ...winterCandidates.filter((item) => ["ost-0005-lessico-venti", "ost-0056-candelora-inverno"]
    .includes(item.id))].map((item) => item.id));

function simulate() {
  const rows = [];
  for (const year of [2026, 2027]) {
    for (let utc = Date.UTC(year, 0, 1, 12); new Date(utc).getUTCFullYear() === year; utc += 86400000) {
      const date = new Date(utc);
      const model = buildDiscoverViewModel({ today: date, location, language: "it" });
      const card = model.sections.find((section) => section.id === "archive")?.cards[0];
      const furModel = buildDiscoverViewModel({ today: date, location, language: "fur" });
      const furCard = furModel.sections.find((section) => section.id === "archive")?.cards[0];
      rows.push({ date: date.toISOString().slice(0, 10), id: card?.id, title: card?.title,
        source: card?.sourceLabel, length: card?.text?.length || 0,
        furId: furCard?.id, furLength: furCard?.text?.length || 0 });
    }
  }
  return rows;
}

describe("Scopri archive rotation research", () => {
  it("maps the actual archive slot over 2026–27", () => {
    const rows = simulate();
    expect(rows).toHaveLength(730);
    expect(rows.filter((row) => !row.id || !row.length || !row.furId || !row.furLength)).toEqual([]);
    expect(rows.filter((row) => row.id !== row.furId)).toEqual([]);
    const windows = rows.slice(6).map((_, index) => ({
      from: rows[index].date, to: rows[index + 6].date,
      ids: [...new Set(rows.slice(index, index + 7).map((row) => row.id).filter(Boolean))],
    }));
    const minimumDistinctInSevenDays = Math.min(...windows.map((window) => window.ids.length));
    const thinWeeks = windows.filter((window) => window.ids.length === minimumDistinctInSevenDays);
    const counts = Object.entries(rows.reduce((accumulator, row) => {
      if (row.id) accumulator[row.id] = (accumulator[row.id] || 0) + 1;
      return accumulator;
    }, {})).sort((first, second) => second[1] - first[1]);
    const adjacentReturns = rows.filter((row, index) => index > 0 && row.id && row.id === rows[index - 1].id)
      .map(({ date, id }) => ({ date, id }));
    const sevenDayReturns = rows.filter((row, index) => row.id && rows.slice(Math.max(0, index - 7), index)
      .some((previous) => previous.id === row.id)).length;
    const thinWeeksByMonth = Object.entries(thinWeeks.reduce((accumulator, window) => {
      const month = window.from.slice(5, 7);
      accumulator[month] = (accumulator[month] || 0) + 1;
      return accumulator;
    }, {}));
    const adjacentById = Object.entries(adjacentReturns.reduce((accumulator, row) => {
      accumulator[row.id] = (accumulator[row.id] || 0) + 1;
      return accumulator;
    }, {})).sort((first, second) => second[1] - first[1]);
    console.info(JSON.stringify({ days: rows.length, archiveDays: rows.filter((row) => row.id).length,
      distinctStories: counts.length, adjacentReturnCount: adjacentReturns.length,
      sevenDayReturns, minimumDistinctInSevenDays, thinWeekCount: thinWeeks.length,
      thinWeeksByMonth, adjacentById,
      mostFrequent: counts.slice(0, 6),
      candidateDraftIdsInArchive: [...candidateIds].filter((id) => rows.some((row) => row.id === id)),
      candidateDraftDaysInArchive: rows.filter((row) => candidateIds.has(row.id)).length }));
  }, 30000);
});
