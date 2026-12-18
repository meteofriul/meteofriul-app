import { describe, expect, it } from "vitest";

import originalRecords from "../../data/ostermannCulturalDiscover.json";
import tranche from "../../data/ostermannNarrativeReviewTranche02.json";
import { buildAlmanacViewModel } from "../../features/almanac/almanacViewModel";
import { buildDiscoverEditorialCalendarAudit } from "../../features/discover/discoverEditorialCalendarAudit";
import { buildDiscoverViewModel } from "../../features/discover/discoverViewModel";
import { buildPilotDiscoverCulture } from "../../features/discover/pilotDiscoverSections";
import { pickDailyTradition } from "../almanac/almanacData";
import { applyApprovedOstermannNarratives } from "./approvedOstermannNarratives";
import { getDiscoverCulturalRecords } from "./discoverCulturalRecords";
import { getDiscoverTemporalRank } from "./discoverTemporalSelection";

const originalsById = new Map(originalRecords.map((record) => [record.id, record]));
const reviewedById = new Map(tranche.map((record) => [record.id, record]));
const sourceRuntime = new Map(applyApprovedOstermannNarratives(originalRecords, { includeSirio: false })
  .map((record) => [record.id, record]));
const discoverRuntime = new Map(getDiscoverCulturalRecords().map((record) => [record.id, record]));
const calendarRows = [2026, 2027].flatMap((year) => buildDiscoverEditorialCalendarAudit({ year }).rows);
const selectedDate = (kind, id) => calendarRows.find((row) => row[kind]?.id === id)?.date;

describe("Ostermann narrative review: second tranche", () => {
  it("links ten bilingual stories to documented pages without changing their calendar fields", () => {
    expect(tranche).toHaveLength(10);
    expect(reviewedById.size).toBe(10);

    for (const review of tranche) {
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
    // The pre-existing Scopri weather policy moves this record to the archive.
    expect(discoverRuntime.get("ost-0024-monti-col-cappello")).toMatchObject({
      section: "archivio_tradizioni", recurrence: "seasonal",
    });
  });

  it("actually selects every reviewed record in its intended section across 2026–27", () => {
    const seen = new Set();
    for (const row of calendarRows) {
      const daily = pickDailyTradition(new Date(`${row.date}T12:00:00`));
      for (const id of [daily?.id, row.archive?.id, row.ritual?.id]) {
        if (reviewedById.has(id)) seen.add(id);
      }
    }
    expect(seen).toEqual(new Set(reviewedById.keys()));
  }, 30000);

  it("keeps the dated harvest and mesais stories inside their original windows", () => {
    for (const [id, inside, outside] of [
      ["ost-0032-santi-estivi-vendemmie", ["2026-08-10", "2026-09-09"], ["2026-08-09", "2026-09-10"]],
      ["ost-0033-mesais-calende", ["2026-12-26", "2027-01-06"], ["2026-12-25", "2027-01-07"]],
    ]) {
      const record = discoverRuntime.get(id);
      inside.forEach((date) => expect(getDiscoverTemporalRank(record, date)).toBe(2));
      outside.forEach((date) => expect(getDiscoverTemporalRank(record, date)).toBeNull());
    }
  });

  it.each(["it", "fur"])("renders the %s story in the daily, archive and ritual paths", (language) => {
    const dailyDate = calendarRows.find((row) => (
      pickDailyTradition(new Date(`${row.date}T12:00:00`))?.id === "ost-0012-luna-maiale"
    ))?.date;
    expect(dailyDate).toBeTruthy();
    const date = new Date(`${dailyDate}T12:00:00`);
    const calendar = buildAlmanacViewModel({ date, language, now: date });
    const culture = buildPilotDiscoverCulture({ calendar, language });
    expect(culture.traditions.cards.find((card) => card.id === "ost-0012-luna-maiale")?.text)
      .toBe(reviewedById.get("ost-0012-luna-maiale").text[language]);

    for (const [kind, section, id] of [
      ["archive", "archive", "ost-0024-monti-col-cappello"],
      ["ritual", "rituals", "ost-0033-mesais-calende"],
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
});
