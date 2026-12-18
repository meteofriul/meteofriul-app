import { describe, expect, it } from "vitest";

import publishedRecords from "../../data/ostermannCulturalDiscover.json";
import reviewRecords from "../../data/ostermannNarrativeReview.json";
import { getDiscoverCulturalRecords } from "../discover/discoverCulturalRecords";
import { getDiscoverTemporalRank } from "../discover/discoverTemporalSelection";
import { applyOstermannCalendarCorrections } from "../discover/ostermannCalendarCorrections";
import { pickDailyTradition } from "./almanacData";

const byId = new Map(reviewRecords.map((record) => [record.id, record]));

describe("Ostermann narrative review calendar", () => {
  it("keeps new bilingual copy in review, separate from the published catalog", () => {
    expect(reviewRecords).toHaveLength(8);
    expect(byId.size).toBe(reviewRecords.length);

    for (const record of reviewRecords) {
      expect(record.languageStatus).toEqual({
        it: "review_draft",
        fur: "pending_human_review",
      });
      expect(record.title.it.length).toBeGreaterThan(10);
      expect(record.title.fur.length).toBeGreaterThan(10);
      expect(record.text.it.length).toBeGreaterThan(180);
      expect(record.text.fur.length).toBeGreaterThan(180);
      expect(record.sourceTextPage).toBeGreaterThan(0);
    }

    expect(publishedRecords.some((record) => record.id === "ost-0055-sirio-canicola")).toBe(false);
    expect(publishedRecords.find((record) => record.id === "ost-0055-orione-sirio-pleiadi")?.appShort.it)
      .toBe("Le stelle come calendario notturno.");
  });

  it.each([
    ["ost-0027-marzo-aprile-annata", "03-01", "04-30", "02-28", "05-01"],
    ["ost-0049-annata-pioggia-gennaio", "01-01", "01-31", "12-31", "02-01"],
    ["ost-0030-canicola-stagione", "07-21", "08-31", "07-20", "09-01"],
    ["ost-0055-orione-sirio-pleiadi", "01-01", "01-31", "12-31", "02-01"],
    ["ost-0010-luna-settembre", "09-01", "09-30", "08-31", "10-01"],
  ])("bounds %s to its narrative month or period", (id, first, last, before, after) => {
    const record = byId.get(id);
    expect(getDiscoverTemporalRank(record, `2026-${first}`)).toBe(2);
    expect(getDiscoverTemporalRank(record, `2026-${last}`)).toBe(2);
    expect(getDiscoverTemporalRank(record, `2026-${before}`)).toBeNull();
    expect(getDiscoverTemporalRank(record, `2026-${after}`)).toBeNull();
  });

  it.each([
    ["ost-0054-almanacchi-lunari", "02-14", "02-13", "02-15"],
    ["ost-0035-freddo-santi-temperatura", "02-24", "02-23", "02-25"],
    ["ost-0055-sirio-canicola", "07-21", "07-20", "07-22"],
  ])("keeps %s on its documented day", (id, day, before, after) => {
    const record = byId.get(id);
    expect(getDiscoverTemporalRank(record, `2026-${day}`)).toBe(0);
    expect(getDiscoverTemporalRank(record, `2026-${before}`)).toBeNull();
    expect(getDiscoverTemporalRank(record, `2026-${after}`)).toBeNull();
  });

  it("does not offer the winter star story on Sirio's July day", () => {
    expect(getDiscoverTemporalRank(byId.get("ost-0055-orione-sirio-pleiadi"), "2026-07-21"))
      .toBeNull();
    expect(getDiscoverTemporalRank(byId.get("ost-0055-sirio-canicola"), "2026-01-21"))
      .toBeNull();
  });

  it("limits the currently displayed granaio card to January without empty days", () => {
    const raw = publishedRecords.find((record) => record.id === "ost-0049-annata-pioggia-gennaio");
    const corrected = getDiscoverCulturalRecords().find((record) => record.id === raw.id);
    expect(raw.dateRanges).toEqual(["01-01..02-28"]);
    expect(corrected.dateRanges).toEqual(["01-01..01-31"]);
    expect(getDiscoverTemporalRank(corrected, "2026-01-31")).toBe(2);
    expect(getDiscoverTemporalRank(corrected, "2026-02-01")).toBeNull();
    expect(applyOstermannCalendarCorrections(publishedRecords).filter((record) => record !== publishedRecords.find((item) => item.id === record.id)))
      .toHaveLength(1);

    for (let day = 1; day <= 28; day += 1) {
      expect(pickDailyTradition(new Date(2026, 1, day, 12))?.id).not.toBe(raw.id);
    }

    for (const year of [2026, 2027]) {
      for (let month = 0; month < 12; month += 1) {
        const days = new Date(year, month + 1, 0).getDate();
        for (let day = 1; day <= days; day += 1) {
          const date = new Date(year, month, day, 12);
          expect(pickDailyTradition(date)?.id, date.toISOString().slice(0, 10)).toBeTruthy();
        }
      }
    }
  });

  it("keeps a calendar candidate on every day after the proposed replacement", () => {
    const proposedCatalog = [
      ...publishedRecords.filter((record) => record.section === "almanacco" && !byId.has(record.id)),
      ...reviewRecords,
    ];

    for (const year of [2026, 2027]) {
      for (let month = 0; month < 12; month += 1) {
        const days = new Date(year, month + 1, 0).getDate();
        for (let day = 1; day <= days; day += 1) {
          const date = new Date(year, month, day, 12);
          expect(
            proposedCatalog.some((record) => getDiscoverTemporalRank(record, date) !== null),
            `No tradition candidate on ${date.toISOString().slice(0, 10)}`,
          ).toBe(true);
        }
      }
    }
  });
});
