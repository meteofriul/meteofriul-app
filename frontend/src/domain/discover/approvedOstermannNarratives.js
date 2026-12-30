import narrativeReviews from "../../data/ostermannNarrativeReview.json";
import tranche02Reviews from "../../data/ostermannNarrativeReviewTranche02.json";
import tranche03Reviews from "../../data/ostermannNarrativeReviewTranche03.json";
import tranche04Reviews from "../../data/ostermannNarrativeReviewTranche04.json";
import tranche05Reviews from "../../data/ostermannNarrativeReviewTranche05.json";
import displayCorrections from "../../data/discover/ostermannDisplayCorrections.json";
import { applyOstermannCalendarCorrections } from "./ostermannCalendarCorrections";

const approvedStories = [...narrativeReviews, ...tranche02Reviews, ...tranche03Reviews, ...tranche04Reviews, ...tranche05Reviews].filter((story) =>
  story.languageStatus?.it === "approved"
  && story.languageStatus?.fur === "approved"
  && story.title?.it && story.title?.fur
  && story.text?.it && story.text?.fur);
const storiesById = new Map(approvedStories.map((story) => [story.id, story]));
const calendarReviewedIds = new Set(narrativeReviews.map((story) => story.id));
const displayCopyById = new Map(displayCorrections.records.map((item) => [item.id, item.text]));

// The historical source catalog remains a fixed audit snapshot. Almanacco and
// the Discover archive receive the same reviewed windows and stories. Sirio is
// added only to the daily tradition: the archive has its own rotation.
export function applyApprovedOstermannNarratives(records, { includeSirio = true } = {}) {
  const corrected = applyOstermannCalendarCorrections(records).map((record) => {
    const displayText = displayCopyById.get(record.id);
    return displayText ? { ...record, text: displayText } : record;
  });
  const mapped = corrected.map((record) => {
    const story = storiesById.get(record.id);
    if (!story) return record;
    return {
      ...record,
      ...(calendarReviewedIds.has(record.id) ? {
        recurrence: story.recurrence,
        dateAnchors: story.dateAnchors,
        dateRanges: story.dateRanges,
        seasons: story.seasons,
      } : {}),
      ...(record.id === "ost-0001-nubi-pioggia" ? { sourceStatus: "controllato_parziale" } : {}),
      discoverStory: { it: { title: story.title.it, text: story.text.it },
        fur: { title: story.title.fur, text: story.text.fur } },
      discoverStoryReview: { it: "approved", fur: "approved",
        basis: "user_delegated_assisted_editorial_review", reviewer: "assistant",
        independentHumanReview: false },
    };
  });

  const sirio = storiesById.get("ost-0055-sirio-canicola");
  const stars = mapped.find((record) => record.id === "ost-0055-orione-sirio-pleiadi");
  if (!includeSirio || !sirio || !stars || mapped.some((record) => record.id === sirio.id)) return mapped;

  return [...mapped, {
    ...stars,
    id: sirio.id,
    sourceId: sirio.id,
    recurrence: sirio.recurrence,
    dateAnchors: sirio.dateAnchors,
    dateRanges: sirio.dateRanges,
    seasons: sirio.seasons,
    areas: ["fvg", "carnia"],
    title: sirio.title,
    text: sirio.text,
    appShort: {
      it: "Sirio all'alba e i presagi della Canicola.",
      fur: "Siri sul cricâ dal dì e i pronostics de Canicule.",
    },
    source: { ...stars.source, note: "Ostermann 1894, pagina PDF 31 / pagina testo 6; episodio di Sirio separato dalla scheda di gennaio." },
    sourceNote: "Sirio all'alba del 21 luglio, separato da Orione e Pleiadi.",
    discoverStory: { it: { title: sirio.title.it, text: sirio.text.it },
      fur: { title: sirio.title.fur, text: sirio.text.fur } },
    discoverStoryReview: { it: "approved", fur: "approved",
      basis: "user_delegated_assisted_editorial_review", reviewer: "assistant",
      independentHumanReview: false },
    languageStatus: { it: "approved", fur: "approved" },
  }];
}
