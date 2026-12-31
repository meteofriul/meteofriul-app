import { describe, expect, it } from "vitest";

import { pickDailyTradition } from "../src/domain/almanac/almanacData";
import tranche04 from "./ostermannFrequentNarrativeDrafts.json";
import tranche05 from "./ostermannFrequentNarrativeDraftsTranche05.json";
import tranche06 from "./ostermannFrequentNarrativeDraftsTranche06.json";
import tranche07 from "./ostermannFrequentNarrativeDraftsTranche07.json";
import tranche08 from "./ostermannFrequentNarrativeDraftsTranche08.json";
import winterCandidates from "./ostermannWinterCandidateDrafts.json";

const candelora = winterCandidates.find((item) => item.id === "ost-0056-candelora-inverno");
const candidates = [...tranche04, ...tranche05, ...tranche06, ...tranche07, ...tranche08,
  winterCandidates.find((item) => item.id === "ost-0005-lessico-venti"), candelora];
const candidatesById = new Map(candidates.map((item) => [item.id, item]));
const weatherCases = [null, { condition: "sereno", temperature: 12, windSpeed: 4 },
  { condition: "pioggia", temperature: 8, windSpeed: 4 },
  { condition: "vento forte", temperature: 8, windSpeed: 35 },
  { condition: "neve", temperature: 0, windSpeed: 4 }];

function simulate(mixedWeather = false) {
  const rows = [];
  let dayIndex = 0;
  for (const year of [2026, 2027]) {
    for (let utc = Date.UTC(year, 0, 1, 12); new Date(utc).getUTCFullYear() === year; utc += 86400000) {
      const date = new Date(utc);
      const item = pickDailyTradition(date, mixedWeather ? weatherCases[dayIndex % weatherCases.length] : null);
      const candidate = candidatesById.get(item?.id);
      const story = candidate || item?.discoverStory;
      rows.push({ date: date.toISOString().slice(0, 10), id: item?.id,
        kind: candidate ? "candidate" : item?.discoverStory ? "approved" : "short",
        it: candidate?.text.it || story?.it?.text || item?.text?.it,
        fur: candidate?.text.fur || story?.fur?.text || item?.text?.fur });
      dayIndex += 1;
    }
  }
  return rows;
}

describe("hypothetical extended Almanacco narrative rotation", () => {
  it("covers each day with a bilingual long story in the 2026–27 calendar", () => {
    expect(candidates).toHaveLength(21);
    expect(candidatesById.size).toBe(21);
    const rows = simulate();
    expect(rows).toHaveLength(730);
    expect(rows.filter((row) => !row.id || !row.it || !row.fur)).toEqual([]);
    expect(rows.filter((row) => row.kind === "short")).toEqual([]);
    const adjacentReturns = rows.filter((row, index) => index > 0 && row.id === rows[index - 1].id)
      .map(({ date, id }) => ({ date, id }));
    for (const candidate of candidates) {
      expect(rows.filter((row) => row.id === candidate.id).length, candidate.id)
        .toBe(candidate.selectionFrequency730);
    }

    const mixedRows = simulate(true);
    expect(mixedRows.map((row) => row.id)).toEqual(rows.map((row) => row.id));
    const sevenDayReturns = rows.filter((row, index) => rows.slice(Math.max(0, index - 7), index)
      .some((previous) => previous.id === row.id)).length;
    const thirtyDayReturns = rows.filter((row, index) => rows.slice(Math.max(0, index - 30), index)
      .some((previous) => previous.id === row.id)).length;
    const counts = Object.entries(rows.reduce((accumulator, row) => {
      accumulator[row.id] = (accumulator[row.id] || 0) + 1;
      return accumulator;
    }, {})).sort((first, second) => second[1] - first[1]);
    const minimumDistinctInSevenDays = Math.min(...rows.slice(6).map((_, index) =>
      new Set(rows.slice(index, index + 7).map((row) => row.id)).size));
    console.info(JSON.stringify({ days: rows.length, distinctStories: new Set(rows.map((row) => row.id)).size,
      candidateDays: rows.filter((row) => row.kind === "candidate").length,
      approvedDays: rows.filter((row) => row.kind === "approved").length,
      shortDays: rows.filter((row) => row.kind === "short").length,
      adjacentReturns, sevenDayReturns, thirtyDayReturns, minimumDistinctInSevenDays,
      mostFrequent: counts.slice(0, 10),
      lastTrancheDates: rows.filter((row) => [...tranche08, candelora].some((candidate) => candidate.id === row.id))
        .map(({ date, id }) => ({ date, id })),
      specialDays: rows.filter((row) => ["02-02", "06-24", "07-21", "12-25"].includes(row.date.slice(5)))
        .map(({ date, id }) => ({ date, id })) }));
  });
});
