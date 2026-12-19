import { getDiscoverCulturalRecords } from "../src/domain/discover/discoverCulturalRecords";
import drafts from "./scopriNewMaterialDrafts.json";

export const marchDraft = drafts.find((record) => record.id === "review-march-work");
export const septemberDraft = drafts.find((record) => record.id === "review-september-stores");
export const baseDiscoverRecords = getDiscoverCulturalRecords();

// Review-only input. Temporary eligibility lets the real selector compare
// hypothetical cards; these flags do not approve or publish the drafts.
export function makeReviewScenarioRecord(draft, calendar) {
  return {
    id: draft.id,
    section: "archivio_tradizioni",
    type: draft.id === marchDraft.id ? "calendario" : "agricoltura",
    priority: 9,
    seasons: [draft.id === marchDraft.id ? "primavera" : "autunno"],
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
