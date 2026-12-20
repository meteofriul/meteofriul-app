import { getDiscoverCulturalRecords } from "../src/domain/discover/discoverCulturalRecords";
import drafts from "./scopriNewMaterialDrafts.json";

export const marchDraft = drafts.find((record) => record.id === "review-march-work");
export const marchEarlyDraft = drafts.find((record) => record.id === "review-march-magredis-vine");
export const septemberDraft = drafts.find((record) => record.id === "review-september-stores");
export const aprilDraft = drafts.find((record) => record.id === "review-april-silkworms");
export const julyDraft = drafts.find((record) => record.id === "review-july-carved-harvest");
export const hayDraft = drafts.find((record) => record.id === "review-july-claut-hay");
export const baseDiscoverRecords = getDiscoverCulturalRecords();

const scenarioPresentation = {
  [marchDraft.id]: { type: "calendario", season: "primavera" },
  [marchEarlyDraft.id]: { type: "calendario", season: "primavera" },
  [aprilDraft.id]: { type: "vita_quotidiana", season: "primavera" },
  [julyDraft.id]: { type: "agricoltura", season: "estate" },
  [hayDraft.id]: { type: "agricoltura", season: "estate" },
  [septemberDraft.id]: { type: "agricoltura", season: "autunno" },
};

// Review-only input. Temporary eligibility lets the real selector compare
// hypothetical cards; these flags do not approve or publish the drafts.
export function makeReviewScenarioRecord(draft, calendar) {
  return {
    id: draft.id,
    section: "archivio_tradizioni",
    type: scenarioPresentation[draft.id].type,
    priority: 9,
    seasons: [scenarioPresentation[draft.id].season],
    editorialStatus: "ready_it",
    languageStatus: { it: "approved", fur: "approved" },
    title: draft.title,
    text: draft.text,
    source: draft.source,
    ...calendar,
  };
}

export const proposedDiscoverRecords = [
  ...baseDiscoverRecords,
  makeReviewScenarioRecord(marchDraft, { ...marchDraft.calendarProposal, recurrence: "date_range" }),
  makeReviewScenarioRecord(septemberDraft, { ...septemberDraft.calendarProposal, recurrence: "date_range" }),
];

export const expandedDiscoverRecords = [
  ...proposedDiscoverRecords,
  makeReviewScenarioRecord(aprilDraft, { ...aprilDraft.calendarProposal, recurrence: "date_range" }),
  makeReviewScenarioRecord(julyDraft, julyDraft.calendarProposal),
];

export const hayTrialDiscoverRecords = [
  ...expandedDiscoverRecords,
  makeReviewScenarioRecord(hayDraft, hayDraft.calendarProposal),
];

export const marchEarlyTrialDiscoverRecords = [
  ...hayTrialDiscoverRecords,
  makeReviewScenarioRecord(marchEarlyDraft, marchEarlyDraft.calendarProposal),
];
