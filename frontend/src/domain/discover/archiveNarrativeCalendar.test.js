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
    expect(catalog).toHaveLength(109);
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
});
