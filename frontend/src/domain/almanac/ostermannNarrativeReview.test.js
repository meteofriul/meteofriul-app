import { describe, expect, it } from "vitest";

import originalRecords from "../../data/ostermannCulturalDiscover.json";
import reviewRecords from "../../data/ostermannNarrativeReview.json";
import { applyApprovedOstermannNarratives } from "../discover/approvedOstermannNarratives";
import { getDiscoverTemporalRank } from "../discover/discoverTemporalSelection";
import { pickDailyTradition } from "./almanacData";
import { buildAlmanacViewModel } from "../../features/almanac/almanacViewModel";
import { buildPilotDiscoverCulture } from "../../features/discover/pilotDiscoverSections";

const byId = new Map(reviewRecords.map((record) => [record.id, record]));
const runtime = applyApprovedOstermannNarratives(originalRecords);
const runtimeById = new Map(runtime.map((record) => [record.id, record]));

describe("Ostermann narrative promotion", () => {
  it("keeps the source snapshot intact and links eight reviewed bilingual stories", () => {
    expect(reviewRecords).toHaveLength(8);
    expect(byId.size).toBe(8);
    expect(originalRecords.some((record) => record.id === "ost-0055-sirio-canicola")).toBe(false);
    expect(originalRecords.find((record) => record.id === "ost-0055-orione-sirio-pleiadi")?.appShort.it)
      .toBe("Le stelle come calendario notturno.");
    expect(runtime).toHaveLength(originalRecords.length + 1);

    for (const story of reviewRecords) {
      const record = runtimeById.get(story.id);
      expect(story.languageStatus).toEqual({ it: "approved", fur: "approved" });
      expect(record?.discoverStory).toEqual({
        it: { title: story.title.it, text: story.text.it },
        fur: { title: story.title.fur, text: story.text.fur },
      });
      expect(record?.discoverStoryReview).toMatchObject({
        it: "approved", fur: "approved", reviewer: "assistant", independentHumanReview: false,
      });
      expect(story.sourceTextPage).toBeGreaterThan(0);
      expect(record?.dateRanges).toEqual(story.dateRanges);
      expect(record?.dateAnchors).toEqual(story.dateAnchors);
    }
  });

  it.each([
    ["ost-0027-marzo-aprile-annata", "03-01", "04-30", "02-28", "05-01"],
    ["ost-0049-annata-pioggia-gennaio", "01-01", "01-31", "12-31", "02-01"],
    ["ost-0030-canicola-stagione", "07-21", "08-31", "07-20", "09-01"],
    ["ost-0055-orione-sirio-pleiadi", "01-01", "01-31", "12-31", "02-01"],
    ["ost-0010-luna-settembre", "09-01", "09-30", "08-31", "10-01"],
  ])("bounds %s to its narrative period", (id, first, last, before, after) => {
    const record = runtimeById.get(id);
    expect(getDiscoverTemporalRank(record, `2026-${first}`)).toBe(2);
    expect(getDiscoverTemporalRank(record, `2026-${last}`)).toBe(2);
    expect(getDiscoverTemporalRank(record, `2026-${before}`)).toBeNull();
    expect(getDiscoverTemporalRank(record, `2026-${after}`)).toBeNull();
  });

  it.each([
    ["ost-0054-almanacchi-lunari", "02-14", "02-13", "02-15"],
    ["ost-0035-freddo-santi-temperatura", "02-24", "02-23", "02-25"],
    ["ost-0055-sirio-canicola", "07-21", "07-20", "07-22"],
  ])("limits %s to its documented day", (id, day, before, after) => {
    const record = runtimeById.get(id);
    expect(getDiscoverTemporalRank(record, `2026-${day}`)).toBe(0);
    expect(getDiscoverTemporalRank(record, `2026-${before}`)).toBeNull();
    expect(getDiscoverTemporalRank(record, `2026-${after}`)).toBeNull();
  });

  it("separates winter stars from July Sirio in the actual daily selector", () => {
    expect(getDiscoverTemporalRank(runtimeById.get("ost-0055-orione-sirio-pleiadi"), "2026-07-21"))
      .toBeNull();
    expect(getDiscoverTemporalRank(runtimeById.get("ost-0055-sirio-canicola"), "2026-01-21"))
      .toBeNull();
    expect(pickDailyTradition(new Date(2026, 6, 21, 12))?.id).toBe("ost-0055-sirio-canicola");
  });

  it.each(["it", "fur"])("shows the reviewed %s story in Scopri while Almanacco stays brief", (language) => {
    const date = new Date(2026, 6, 21, 12);
    const calendar = buildAlmanacViewModel({ date, language, now: date });
    const culture = buildPilotDiscoverCulture({ calendar, language });
    const sirio = byId.get("ost-0055-sirio-canicola");
    expect(calendar.raw.tradition.id).toBe(sirio.id);
    expect(culture.traditions.cards.find((card) => card.id === sirio.id)).toMatchObject({
      title: sirio.title[language], text: sirio.text[language],
    });
    expect(calendar.tradition.body).toBe(runtimeById.get(sirio.id).appShort[language]);
  });

  it("continues to select a tradition every day of 2026 and 2027", () => {
    const selectedReviewed = new Set();
    for (const year of [2026, 2027]) {
      for (let month = 0; month < 12; month += 1) {
        const days = new Date(year, month + 1, 0).getDate();
        for (let day = 1; day <= days; day += 1) {
          const date = new Date(year, month, day, 12);
          const selected = pickDailyTradition(date);
          expect(selected?.id, date.toISOString().slice(0, 10)).toBeTruthy();
          if (byId.has(selected.id)) selectedReviewed.add(selected.id);
        }
      }
    }
    expect(selectedReviewed).toEqual(new Set(byId.keys()));
  });
});
