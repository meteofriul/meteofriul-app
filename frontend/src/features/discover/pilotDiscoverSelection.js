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

function selectDay({ date, language, location, municipalityLocation, avoidStoryIds = [] }) {
  return {
    model: buildDiscoverViewModel({
      avoidStoryIds, today: date, language, location, municipalityLocation,
    }),
    almanac: buildAlmanacViewModel({
      avoidStoryIds, date, now: date, language, location,
    }),
  };
}

function visibleStoryIds({ model, almanac }, language) {
  const previousCulture = buildPilotDiscoverCulture({
    calendar: almanac,
    sections: model.sections,
    language,
    copy: model.copy,
    excludedCards: excludedCards(model),
  });
  return previousCulture.traditions.cards
    .flatMap((card) => [card.id, card.contentKey])
    .filter(Boolean);
}

// Replay the civil week from its beginning so every day in that week sees the
// same previous-day selection. Dated stories still win.
export function buildPilotDiscoverSelection({
  today = new Date(), language = "it", location, municipalityLocation = location,
} = {}) {
  const weekStart = new Date(today);
  weekStart.setDate(weekStart.getDate() - (weekStart.getDay() + 6) % 7);
  const beforeWeek = new Date(weekStart);
  beforeWeek.setDate(beforeWeek.getDate() - 1);
  let previous = selectDay({
    date: beforeWeek, language, location, municipalityLocation,
  });
  for (const cursor = new Date(weekStart); cursor <= today; cursor.setDate(cursor.getDate() + 1)) {
    previous = selectDay({
      date: new Date(cursor), language, location, municipalityLocation,
      avoidStoryIds: visibleStoryIds(previous, language),
    });
  }
  return previous;
}
