import { getDiscoverCulturalRecords, getOstermannCulturalRecords } from "../src/domain/discover/discoverCulturalRecords";
import drafts from "./scopriNewMaterialDrafts.json";

export const julyDraft = drafts.find((record) => record.id === "review-july-carved-harvest");
export const currentDiscoverRecords = getDiscoverCulturalRecords();
export const oldSanGiorgio = getOstermannCulturalRecords()
  .find((record) => record.id === "ost-0050-san-giorgio-primavera");
const promotedIds = new Set([
  "institutional-archive-coderno-mietitura-pilacorte",
  "institutional-ritual-pioggia-tra-madonis",
  "institutional-archive-san-giorgio-san-marco",
]);
// Recreate the catalog before this tranche for the historical rotation comparisons.
export const baseDiscoverRecords = [oldSanGiorgio,
  ...currentDiscoverRecords.filter((record) => !promotedIds.has(record.id))];
export const farraArchive = baseDiscoverRecords.find((record) => record.id === "institutional-archive-farra-bachi-da-seta");
export const magredisArchive = baseDiscoverRecords.find((record) => record.id === "institutional-archive-magredis-potatura-vite");
export const sanGiuseppeArchive = baseDiscoverRecords.find((record) => record.id === "institutional-archive-san-giuseppe-lumi");
export const septemberArchive = baseDiscoverRecords.find((record) => record.id === "institutional-archive-settembre-scorte");
export const clautArchive = baseDiscoverRecords.find((record) => record.id === "institutional-archive-claut-fieno-magro");
export const beforeClautDiscoverRecords = baseDiscoverRecords.filter((record) => record !== clautArchive);
export const beforeSeptemberDiscoverRecords = beforeClautDiscoverRecords.filter((record) => record !== septemberArchive);
export const beforeSanGiuseppeDiscoverRecords = beforeSeptemberDiscoverRecords.filter((record) => record !== sanGiuseppeArchive);
export const beforeMagredisDiscoverRecords = beforeSanGiuseppeDiscoverRecords.filter((record) => record !== magredisArchive);
export const beforeFarraDiscoverRecords = beforeMagredisDiscoverRecords.filter((record) => record !== farraArchive);

const scenarioPresentation = {
  [julyDraft.id]: { type: "agricoltura", season: "estate", priority: 9 },
  "review-july-rain-ritual": { type: "rito", season: "estate", priority: 9 },
  "review-george-mark": { type: "calendario", season: "primavera", priority: 8 },
};

// Review-only replay of the former drafts against the pre-promotion baseline.
// Runtime eligibility is recorded separately in the approved catalog entries.
export function makeReviewScenarioRecord(draft, calendar) {
  const presentation = scenarioPresentation[draft.id];
  return {
    id: draft.id,
    section: calendar.sectionId === "rituals" ? "riti_credenze_popolari" : "archivio_tradizioni",
    type: presentation.type,
    priority: presentation.priority,
    seasons: presentation.season ? [presentation.season] : [],
    editorialStatus: "ready_it",
    languageStatus: { it: "approved", fur: "approved" },
    title: draft.title,
    text: draft.text,
    source: draft.source,
    ...calendar,
  };
}

export function getPendingDraftTrialRecords(draft) {
  const previousId = draft.replacesCandidateId;
  const baseline = previousId
    ? baseDiscoverRecords.filter((record) => record.id !== previousId)
    : baseDiscoverRecords;
  return [...baseline, makeReviewScenarioRecord(draft, draft.calendarProposal)];
}

export const proposedDiscoverRecords = [
  ...beforeFarraDiscoverRecords,
  sanGiuseppeArchive,
  septemberArchive,
];

export const expandedDiscoverRecords = [
  ...proposedDiscoverRecords,
  farraArchive,
  makeReviewScenarioRecord(julyDraft, julyDraft.calendarProposal),
];

export const hayTrialDiscoverRecords = [
  ...expandedDiscoverRecords,
  clautArchive,
];

export const marchEarlyTrialDiscoverRecords = [...hayTrialDiscoverRecords, magredisArchive];
