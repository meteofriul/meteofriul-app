import { describe, expect, it } from "vitest";

import originalRecords from "../../data/ostermannCulturalDiscover.json";
import tranche02 from "../../data/ostermannNarrativeReviewTranche02.json";
import tranche03 from "../../data/ostermannNarrativeReviewTranche03.json";
import { buildAlmanacViewModel } from "../../features/almanac/almanacViewModel";
import { buildDiscoverEditorialCalendarAudit } from "../../features/discover/discoverEditorialCalendarAudit";
import { buildDiscoverViewModel } from "../../features/discover/discoverViewModel";
import { buildPilotDiscoverCulture } from "../../features/discover/pilotDiscoverSections";
import { pickDailyTradition } from "../almanac/almanacData";
import { applyApprovedOstermannNarratives } from "./approvedOstermannNarratives";
import { getDiscoverCulturalRecords } from "./discoverCulturalRecords";
import { getDiscoverTemporalRank } from "./discoverTemporalSelection";

const originalsById = new Map(originalRecords.map((record) => [record.id, record]));
const reviewedById = new Map(tranche03.map((record) => [record.id, record]));
const sourceRuntime = new Map(applyApprovedOstermannNarratives(originalRecords, { includeSirio: false })
  .map((record) => [record.id, record]));
const discoverRuntime = new Map(getDiscoverCulturalRecords().map((record) => [record.id, record]));
const calendarRows = [2026, 2027].flatMap((year) => buildDiscoverEditorialCalendarAudit({ year }).rows);
const selectedDate = (kind, id) => calendarRows.find((row) => row[kind]?.id === id)?.date;

describe("Ostermann narrative review: third tranche", () => {
  it("links ten documented bilingual stories without rewriting source or calendar fields", () => {
    expect(tranche03).toHaveLength(10);
    expect(reviewedById.size).toBe(10);
    for (const review of tranche03) {
      const original = originalsById.get(review.id);
      const runtime = sourceRuntime.get(review.id);
      expect(original).toBeTruthy();
      expect([review.sourceTextPage, review.sourceAdditionalTextPage]).toContain(original.source.textPage);
      expect(review.languageStatus).toEqual({ it: "approved", fur: "approved" });
      for (const language of ["it", "fur"]) {
        expect(review.title[language].trim().length).toBeGreaterThan(8);
        expect(review.text[language].trim().length).toBeGreaterThan(100);
        expect(runtime.discoverStory[language]).toEqual({
          title: review.title[language], text: review.text[language],
        });
      }
      expect(runtime.discoverStoryReview).toMatchObject({
        it: "approved", fur: "approved", reviewer: "assistant", independentHumanReview: false,
      });
      for (const field of ["section", "recurrence", "dateAnchors", "dateRanges", "seasons"]) {
        expect(runtime[field]).toEqual(original[field]);
      }
    }
    for (const id of ["ost-0042-vespe-neve-inverno", "ost-0026-pioggia-grandine-streghe",
      "ost-0048-palle-neve-slitte"]) {
      expect(discoverRuntime.get(id)).toMatchObject({
        section: "archivio_tradizioni", recurrence: "seasonal",
      });
    }
  });

  it("actually selects all ten records in the intended sections in 2026–27", () => {
    const seen = new Set();
    const autumnBirdDates = [];
    for (const row of calendarRows) {
      const daily = pickDailyTradition(new Date(`${row.date}T12:00:00`));
      for (const id of [daily?.id, row.archive?.id, row.ritual?.id]) {
        if (reviewedById.has(id)) seen.add(id);
        if (id === "ost-0013-luna-uccelli-bucato") autumnBirdDates.push(row.date);
      }
    }
    expect(seen).toEqual(new Set(reviewedById.keys()));
    expect(autumnBirdDates.length).toBeGreaterThan(0);
    expect(autumnBirdDates.every((date) => ["09", "10", "11"].includes(date.slice(5, 7)))).toBe(true);
  }, 30000);

  it("keeps feast windows and movable Easter eligibility", () => {
    const saints = discoverRuntime.get("ost-0034-san-giovanni-sant-egidio");
    for (const day of ["2026-06-24", "2026-09-01"]) {
      expect(getDiscoverTemporalRank(saints, day)).toBe(0);
    }
    for (const day of ["2026-06-23", "2026-09-02"]) {
      expect(getDiscoverTemporalRank(saints, day)).toBeNull();
    }
    const fires = discoverRuntime.get("ost-0004-san-giovanni");
    expect(getDiscoverTemporalRank(fires, "2026-06-23")).toBe(2);
    expect(getDiscoverTemporalRank(fires, "2026-06-29")).toBe(2);
    expect(getDiscoverTemporalRank(fires, "2026-06-30")).toBeNull();
    const hay = discoverRuntime.get("ost-0029-natale-pasqua-fieno");
    expect(getDiscoverTemporalRank(hay, "2026-12-25")).toBe(0);
    expect(getDiscoverTemporalRank(hay, "2026-04-05")).not.toBeNull();
    expect(getDiscoverTemporalRank(hay, "2026-04-06")).toBeNull();
  });

  it.each(["it", "fur"])("renders the %s story in daily, archive and ritual routes", (language) => {
    const dailyDate = calendarRows.find((row) => (
      pickDailyTradition(new Date(`${row.date}T12:00:00`))?.id === "ost-0022-bissaboga-trombe-vento"
    ))?.date;
    expect(dailyDate).toBeTruthy();
    const date = new Date(`${dailyDate}T12:00:00`);
    const calendar = buildAlmanacViewModel({ date, language, now: date });
    const culture = buildPilotDiscoverCulture({ calendar, language });
    expect(culture.traditions.cards.find((card) => card.id === "ost-0022-bissaboga-trombe-vento")?.text)
      .toBe(reviewedById.get("ost-0022-bissaboga-trombe-vento").text[language]);

    for (const [kind, section, id] of [
      ["archive", "archive", "ost-0026-pioggia-grandine-streghe"],
      ["ritual", "rituals", "ost-0004-san-giovanni"],
    ]) {
      const dateForCard = selectedDate(kind, id);
      expect(dateForCard).toBeTruthy();
      const view = buildDiscoverViewModel({
        today: dateForCard, language,
        location: { city: "Pordenone", province: "Pordenone", region: "Friuli Venezia Giulia" },
      });
      expect(view.sections.find((item) => item.id === section)?.cards[0]).toMatchObject({
        id, title: reviewedById.get(id).title[language], text: reviewedById.get(id).text[language],
      });
    }
  }, 30000);

  it("keeps the two wasp stories distinct and sourced to different diary entries", () => {
    const wine = tranche02.find((record) => record.id === "ost-0028-santi-vigna-vendemmia");
    const snow = reviewedById.get("ost-0042-vespe-neve-inverno");
    expect(wine.sourceTextPage).toBe(167);
    expect(snow.sourceTextPage).toBe(106);
    expect(snow.sourceAdditionalTextPage).toBe(167);
    expect(snow.text.it).not.toBe(wine.text.it);
  });
});
