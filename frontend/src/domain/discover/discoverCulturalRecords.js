import institutionalArchive from "../../data/discover/institutionalArchive.json";
import institutionalRituals from "../../data/discover/institutionalRituals.json";
import ostermannCulturalRecords from "../../data/ostermannCulturalDiscover.json";
import { applyDiscoverWeatherEditorialPolicy } from "./discoverWeatherEditorialPolicy";
import { applyApprovedOstermannNarratives } from "./approvedOstermannNarratives";
import { applyArchiveCalendarCorrections } from "./archiveCalendarCorrections";

export const discoverCulturalRecords = applyArchiveCalendarCorrections([
  ...applyApprovedOstermannNarratives(applyDiscoverWeatherEditorialPolicy(ostermannCulturalRecords), { includeSirio: false })
    // The local San Giorgio/San Marco story replaces this selection in Scopri only.
    // Keep the shared Ostermann catalog intact for Almanacco and source audits.
    .filter((record) => record.id !== "ost-0050-san-giorgio-primavera"),
  ...institutionalRituals,
  ...institutionalArchive,
]);

export function getDiscoverCulturalRecords() {
  return discoverCulturalRecords;
}

export function getInstitutionalRitualRecords() {
  return institutionalRituals;
}

export function getInstitutionalArchiveRecords() {
  return institutionalArchive;
}

export function getOstermannCulturalRecords() {
  return ostermannCulturalRecords;
}

export default discoverCulturalRecords;
