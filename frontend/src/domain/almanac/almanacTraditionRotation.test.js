import { describe, expect, it } from "vitest";

import originalRecords from "../../data/ostermannCulturalDiscover.json";
import { applyApprovedOstermannNarratives } from "../discover/approvedOstermannNarratives";
import { getDiscoverRecordSeasons, normalizeDiscoverSeason } from "../discover/discoverTemporalSelection";
import { getAlmanacSeasonInfo, pickDailyTradition } from "./almanacData";

const WEATHER_CASES = {
  none: null,
  clear: { condition: "sereno", temperature: 12, windSpeed: 4 },
  rain: { condition: "pioggia", temperature: 8, windSpeed: 4 },
  wind: { condition: "vento forte", temperature: 8, windSpeed: 35 },
  snow: { condition: "neve", temperature: 0, windSpeed: 4 },
};

function auditRotation(context) {
  const selectedIds = new Set();
  const sequence = [];
  const specialDates = {};
  let missing = 0;
  let moonGeneral = 0;
  let historicalSelections = 0;
  let longestRun = 0;
  let previousId = null;
  let run = 0;
  let dayIndex = 0;

  for (const year of [2026, 2027]) {
    for (let utc = Date.UTC(year, 0, 1, 12); new Date(utc).getUTCFullYear() === year; utc += 86400000) {
      const iso = new Date(utc).toISOString().slice(0, 10);
      const weather = context === "mixed"
        ? [WEATHER_CASES.none, WEATHER_CASES.clear, WEATHER_CASES.rain,
          WEATHER_CASES.wind, WEATHER_CASES.snow][dayIndex % 5]
        : WEATHER_CASES[context];
      dayIndex += 1;
      const item = pickDailyTradition(new Date(`${iso}T12:00:00`), weather);
      const id = item?.id || null;
      sequence.push(id);
      if (!id) missing += 1;
      if (id) selectedIds.add(id);
      if (id === "ost-0002-luna-lunari") moonGeneral += 1;
      if (item?.recurrence === "weather") historicalSelections += 1;
      run = id === previousId ? run + 1 : 1;
      longestRun = Math.max(longestRun, run);
      previousId = id;
      if (["02-02", "06-24", "07-21", "12-25"].includes(iso.slice(5))) specialDates[iso] = id;
    }
  }

  return { selectedIds, sequence, specialDates, missing, moonGeneral, historicalSelections, longestRun };
}

describe("Almanacco tradition rotation", () => {
  const contexts = ["none", "clear", "rain", "wind", "snow", "mixed"];

  it("keeps daily coverage and exact dates without using weather as evidence of folk signs", () => {
    const noWeather = auditRotation("none");
    for (const context of contexts) {
      const audit = auditRotation(context);
      expect(audit.missing, context).toBe(0);
      expect(audit.longestRun, context).toBeLessThanOrEqual(2);
      expect(audit.sequence, context).toEqual(noWeather.sequence);
      for (const year of [2026, 2027]) {
        expect(audit.specialDates[`${year}-02-02`], context).toBe("ost-0056-candelora-inverno");
        expect(audit.specialDates[`${year}-06-24`], context).toBe("ost-0034-san-giovanni-sant-egidio");
        expect(audit.specialDates[`${year}-07-21`], context).toBe("ost-0055-sirio-canicola");
        expect(audit.specialDates[`${year}-12-25`], context).toBe("ost-0029-natale-pasqua-fieno");
      }
    }
    expect(noWeather.historicalSelections).toBeGreaterThan(0);
    expect(noWeather.historicalSelections).toBeLessThan(200);
    // The correction of long runs must not worsen the already audited lunar frequency.
    expect(noWeather.moonGeneral).toBeLessThanOrEqual(98);
  });

  it("shows every eligible catalog story within two years", () => {
    const selectedIds = auditRotation("none").selectedIds;
    const eligibleIds = applyApprovedOstermannNarratives(originalRecords)
      .filter((item) => item.section === "almanacco"
        && !["archive", "excluded"].includes(item.editorialStatus))
      .map((item) => item.id);
    expect(eligibleIds.filter((id) => !selectedIds.has(id))).toEqual([]);
  });

  it("gives March room for other stories during a long calendar range", () => {
    for (const year of [2026, 2027]) {
      const selected = Array.from({ length: 14 }, (_, offset) =>
        pickDailyTradition(new Date(`${year}-03-${String(offset + 1).padStart(2, "0")}T12:00:00`)));
      expect(selected.filter((item) => item?.id === "ost-0027-marzo-aprile-annata").length).toBeLessThanOrEqual(7);
      expect(new Set(selected.map((item) => item?.id)).size).toBeGreaterThanOrEqual(4);
      expect(selected.filter((item) => item?.recurrence === "weather").length).toBeGreaterThanOrEqual(2);
    }
  });

  it("keeps historical weather lore within its explicit season", () => {
    for (const year of [2026, 2027]) {
      for (let utc = Date.UTC(year, 0, 1, 12); new Date(utc).getUTCFullYear() === year; utc += 86400000) {
        const date = new Date(new Date(utc).toISOString().slice(0, 10) + "T12:00:00");
        const item = pickDailyTradition(date);
        if (item?.recurrence !== "weather") continue;
        const seasons = getDiscoverRecordSeasons(item);
        if (!seasons.length || seasons.includes("all")) continue;
        expect(seasons, item.id).toContain(normalizeDiscoverSeason(getAlmanacSeasonInfo(date).id));
      }
    }
  });
});
