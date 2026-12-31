import { describe, expect, it } from "vitest";

import originalRecords from "../../data/ostermannCulturalDiscover.json";
import { buildDiscoverViewModel } from "../../features/discover/discoverViewModel";
import { getDiscoverCulturalRecords } from "./discoverCulturalRecords";
import { getDiscoverTemporalRank } from "./discoverTemporalSelection";

const LOCATION = { city: "Pordenone", province: "Pordenone", region: "Friuli Venezia Giulia" };
const catalog = getDiscoverCulturalRecords();
const record = (id) => catalog.find((item) => item.id === id);
const archiveCard = (date, language = "it") => buildDiscoverViewModel({
  today: date, language, location: LOCATION,
}).sections.find((section) => section.id === "archive")?.cards[0];

describe("Scopri narrative archive calendar", () => {
  it("keeps the source snapshots and the archive inventory stable", () => {
    expect(originalRecords.find((item) => item.id === "ost-0055-orione-sirio-pleiadi")?.recurrence)
      .toBe("seasonal");
    expect(catalog).toHaveLength(116);
    expect(record("ost-0055-sirio-canicola")).toBeUndefined();
    expect(record("ost-0055-orione-sirio-pleiadi").dateRanges).toEqual(["01-01..01-31"]);
  });

  it("prioritizes Alesso on its documented 31 December without removing 1 January", () => {
    const alesso = record("institutional-archive-coscritti-alesso");
    expect(alesso.dateRanges).toEqual(["12-31..01-01"]);
    expect(alesso.dateAnchors).toEqual(["12-31"]);
    expect(getDiscoverTemporalRank(alesso, "2027-12-31")).toBe(0);
    expect(getDiscoverTemporalRank(alesso, "2028-01-01")).toBe(2);
    for (const year of [2027, 2030]) {
      expect(archiveCard(`${year}-12-31`)?.id).toBe(alesso.id);
    }
  });

  it.each(["it", "fur"])("uses the approved %s story in the archive when selected", (language) => {
    const stars = record("ost-0055-orione-sirio-pleiadi");
    const selected = archiveCard("2027-01-01", language);
    expect(selected?.id).toBe(stars.id);
    expect(selected).toMatchObject({
      title: stars.discoverStory[language].title,
      text: stars.discoverStory[language].text,
    });
  });

  it("keeps Magredis eligible from 1 through 18 March, including after leap day", () => {
    const magredis = record("institutional-archive-magredis-potatura-vite");
    for (const year of [2026, 2027, 2028]) {
      expect(getDiscoverTemporalRank(magredis, `${year}-02-28`)).toBeNull();
      expect(getDiscoverTemporalRank(magredis, `${year}-03-01`)).toBe(2);
      expect(getDiscoverTemporalRank(magredis, `${year}-03-18`)).toBe(2);
      expect(getDiscoverTemporalRank(magredis, `${year}-03-19`)).toBeNull();
    }
    expect(getDiscoverTemporalRank(magredis, "2028-02-29")).toBeNull();
  });

  it("keeps the San Giuseppe story eligible as a range from 19 through 31 March", () => {
    const sanGiuseppe = record("institutional-archive-san-giuseppe-lumi");
    for (const year of [2026, 2027, 2028]) {
      expect(getDiscoverTemporalRank(sanGiuseppe, `${year}-03-18`)).toBeNull();
      expect(getDiscoverTemporalRank(sanGiuseppe, `${year}-03-19`)).toBe(2);
      expect(getDiscoverTemporalRank(sanGiuseppe, `${year}-03-31`)).toBe(2);
      expect(getDiscoverTemporalRank(sanGiuseppe, `${year}-04-01`)).toBeNull();
    }
  });

  it("keeps the harvest stores story eligible throughout September", () => {
    const stores = record("institutional-archive-settembre-scorte");
    expect(getDiscoverTemporalRank(stores, "2027-08-31")).toBeNull();
    expect(getDiscoverTemporalRank(stores, "2027-09-01")).toBe(2);
    expect(getDiscoverTemporalRank(stores, "2027-09-30")).toBe(2);
    expect(getDiscoverTemporalRank(stores, "2027-10-01")).toBeNull();
  });

  it("keeps Claut eligible from 21 July through 10 August", () => {
    const hay = record("institutional-archive-claut-fieno-magro");
    expect(getDiscoverTemporalRank(hay, "2027-07-20")).toBeNull();
    expect(getDiscoverTemporalRank(hay, "2027-07-21")).toBe(2);
    expect(getDiscoverTemporalRank(hay, "2027-08-10")).toBe(2);
    expect(getDiscoverTemporalRank(hay, "2027-08-11")).toBeNull();
  });
});
