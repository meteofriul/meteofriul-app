import { buildAlmanacViewModel } from "../almanac/almanacViewModel";
import { buildDiscoverViewModel } from "./discoverViewModel";
import { buildPilotDiscoverCulture } from "./pilotDiscoverSections";

const CULTURE_SECTION_IDS = new Set(["traditional-sayings", "rituals", "archive"]);

function excludedCards(model) {
  return [
    model.focus,
    ...model.sections
      .filter((section) => !CULTURE_SECTION_IDS.has(section.id))
      .flatMap((section) => section.cards),
  ].filter(Boolean);
}

// Coordinate the two independent selectors against the preceding civil day's
// unadjusted pilot selection. The catalogue and dated selections stay intact.
export function buildPilotDiscoverSelection({
  today = new Date(), language = "it", location, municipalityLocation = location,
} = {}) {
  const previousDate = new Date(today);
  previousDate.setDate(previousDate.getDate() - 1);
  const previousModel = buildDiscoverViewModel({
    today: previousDate, language, location, municipalityLocation,
  });
  const previousCalendar = buildAlmanacViewModel({
    date: previousDate, now: previousDate, language, location,
  });
  const previousCulture = buildPilotDiscoverCulture({
    calendar: previousCalendar,
    sections: previousModel.sections,
    language,
    copy: previousModel.copy,
    excludedCards: excludedCards(previousModel),
  });
  const avoidStoryIds = previousCulture.traditions.cards
    .flatMap((card) => [card.id, card.contentKey])
    .filter(Boolean);

  return {
    model: buildDiscoverViewModel({
      avoidStoryIds, today, language, location, municipalityLocation,
    }),
    almanac: buildAlmanacViewModel({
      avoidStoryIds, date: today, now: today, language, location,
    }),
  };
}
