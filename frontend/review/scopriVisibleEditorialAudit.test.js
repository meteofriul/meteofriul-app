import { describe, expect, it } from "vitest";

import { buildPilotCalendarSummary } from "../src/features/discover/pilotCalendarSummary";
import { buildPilotDiscoverCulture } from "../src/features/discover/pilotDiscoverSections";
import { buildPilotDiscoverSelection } from "../src/features/discover/pilotDiscoverSelection";

const location = { city: "Pordenone", province: "Pordenone", region: "Friuli Venezia Giulia" };

function visibleCulture(date, language, place = location) {
  const { model, almanac } = buildPilotDiscoverSelection({ today: date, location: place, language });
  const calendar = buildPilotCalendarSummary(almanac);
  const excludedCards = [
    model.focus,
    ...model.sections
      .filter((section) => !["traditional-sayings", "rituals", "archive"].includes(section.id))
      .flatMap((section) => section.cards),
  ].filter(Boolean);
  const culture = buildPilotDiscoverCulture({
    calendar, sections: model.sections, language, copy: model.copy, excludedCards,
  });
  return { ...culture, auditMeta: {
    almanac: calendar.raw?.tradition?.id,
    archive: model.sections.find((section) => section.id === "archive")?.cards[0]?.id,
    ritual: model.sections.find((section) => section.id === "rituals")?.cards[0]?.id,
  } };
}

function words(value) {
  return String(value || "").trim().split(/\s+/u).filter(Boolean).length;
}

function audit() {
  const groups = { sayings: new Map(), traditions: new Map(), earth: new Map() };
  const visibleTexts = new Map();
  const missing = [];
  const idMismatches = [];
  const adjacent = [];
  const emptyTraditionDays = [];
  let previous = null;

  for (const year of [2026, 2027]) {
    for (let utc = Date.UTC(year, 0, 1, 12); new Date(utc).getUTCFullYear() === year; utc += 86400000) {
      const date = new Date(utc);
      const key = date.toISOString().slice(0, 10);
      const it = visibleCulture(date, "it");
      const fur = visibleCulture(date, "fur");
      for (const group of ["sayings", "traditions"]) {
        const itCards = it[group].cards;
        const furCards = fur[group].cards;
        if (itCards.map((card) => card.id).join("|") !== furCards.map((card) => card.id).join("|")) {
          idMismatches.push({ date: key, group, it: itCards.map((card) => card.id), fur: furCards.map((card) => card.id) });
        }
        for (const card of itCards) {
          const counterpart = furCards.find((candidate) => candidate.id === card.id);
          if (!card.title || !counterpart?.title || !card.text || !counterpart.text) {
            missing.push({ date: key, group, id: card.id });
          }
          const row = groups[group].get(card.id) || { id: card.id, title: card.title,
            count: 0, minWordsIt: Infinity, minWordsFur: Infinity, source: card.sourceLabel, dates: [] };
          row.count += 1;
          row.minWordsIt = Math.min(row.minWordsIt, words(card.text || card.title));
          row.minWordsFur = Math.min(row.minWordsFur, words(counterpart?.text || counterpart?.title));
          row.dates.push(key);
          groups[group].set(card.id, row);
          if (!visibleTexts.has(card.id)) visibleTexts.set(card.id, {
            id: card.id, group, titleIt: card.title, titleFur: counterpart?.title,
            textIt: card.text, textFur: counterpart?.text, source: card.sourceLabel,
          });
        }
      }
      for (const [index, item] of it.earth.items.entries()) {
        const row = groups.earth.get(item) || { text: item, count: 0,
          minWordsIt: Infinity, minWordsFur: Infinity, dates: [] };
        row.count += 1;
        row.minWordsIt = Math.min(row.minWordsIt, words(item));
        row.minWordsFur = Math.min(row.minWordsFur, words(fur.earth.items[index]));
        row.dates.push(key);
        groups.earth.set(item, row);
      }
      const traditionIds = it.traditions.cards.map((card) => card.id);
      if (!traditionIds.length) emptyTraditionDays.push(key);
      if (previous) {
        const repeated = traditionIds.filter((id) => previous.ids.includes(id));
        if (repeated.length) adjacent.push({ date: key, ids: repeated,
          origins: repeated.map((id) => ({ id,
            previous: Object.entries(previous.meta).filter(([, value]) => value === id).map(([name]) => name),
            current: Object.entries(it.auditMeta).filter(([, value]) => value === id).map(([name]) => name),
          })) });
      }
      previous = { date: key, ids: traditionIds, meta: it.auditMeta };
    }
  }
  return { groups, visibleTexts, missing, idMismatches, adjacent, emptyTraditionDays };
}

describe("visible Scopri editorial inventory", () => {
  it("keeps text and the same selection in both languages across all four provinces", () => {
    const places = [
      { city: "Pordenone", province: "Pordenone", region: "Friuli Venezia Giulia" },
      { city: "Udine", province: "Udine", region: "Friuli Venezia Giulia" },
      { city: "Gorizia", province: "Gorizia", region: "Friuli Venezia Giulia" },
      { city: "Trieste", province: "Trieste", region: "Friuli Venezia Giulia" },
    ];
    for (const place of places) {
      for (const year of [2026, 2027]) {
        for (let month = 0; month < 12; month += 1) {
          for (const day of [1, 15, 28]) {
            const date = new Date(Date.UTC(year, month, day, 12));
            const itCulture = visibleCulture(date, "it", place);
            const furCulture = visibleCulture(date, "fur", place);
            for (const group of ["sayings", "traditions"]) {
              const itCards = itCulture[group].cards;
              const furCards = furCulture[group].cards;
              expect(itCards.map(({ id }) => id)).toEqual(furCards.map(({ id }) => id));
              for (let index = 0; index < itCards.length; index += 1) {
                expect(itCards[index].text?.trim()).toBeTruthy();
                expect(furCards[index].text?.trim()).toBeTruthy();
              }
            }
          }
        }
      }
    }
  }, 60000);

  it("shows the Friulian San Giorgio story without its displaced short version", () => {
    for (const language of ["it", "fur"]) {
      const ids = visibleCulture(new Date(Date.UTC(2026, 3, 23, 12)), language)
        .traditions.cards.map((card) => card.id);
      expect(ids).toContain("institutional-archive-san-giorgio-san-marco");
      expect(ids).not.toContain("ost-0050-san-giorgio-primavera");
    }
  });

  it("maps the actual pilot cards in both languages over two years", () => {
    const result = audit();
    expect(result.idMismatches).toEqual([]);
    expect(result.missing).toEqual([]);
    expect(result.groups.sayings.size).toBe(80);
    expect(result.emptyTraditionDays).toEqual([]);
    expect(result.adjacent.length).toBeLessThan(50);
    expect([...result.visibleTexts.values()]
      .filter((row) => row.group === "traditions" && row.textIt === row.textFur)
      .map((row) => row.id)).toEqual([]);
    expect([...result.visibleTexts.values()]
      .filter((row) => /\b(?:TODO|TBD|placeholder|lorem ipsum|qui il tono deve|chi il ton al à di|testo da rivedere)\b/iu
        .test([row.titleIt, row.titleFur, row.textIt, row.textFur].join(" ")))
      .map((row) => row.id)).toEqual([]);
    expect([...result.groups.traditions.values()]
      .filter((row) => row.id.startsWith("ost-") && (row.minWordsIt < 20 || row.minWordsFur < 20))
      .map((row) => row.id)).toEqual([]);
    const summarize = (group) => [...result.groups[group].values()]
      .sort((first, second) => first.minWordsIt - second.minWordsIt || second.count - first.count)
      .map(({ dates, ...row }) => ({ ...row, firstDate: dates[0] }));
    if (globalThis.process?.env?.SCOPRI_EDITORIAL_AUDIT === "1") {
      console.info(JSON.stringify({
        counts: Object.fromEntries(Object.entries(result.groups).map(([name, rows]) => [name, rows.size])),
        shortestTraditions: summarize("traditions").slice(0, 12),
        monthlyTips: summarize("earth"),
        visibleTexts: [...result.visibleTexts.values()],
        adjacentTraditionDays: result.adjacent.length,
        emptyTraditionDays: result.emptyTraditionDays,
        frequentAdjacentTraditions: Object.entries(result.adjacent.flatMap((day) => day.ids)
          .reduce((counts, id) => ({ ...counts, [id]: (counts[id] || 0) + 1 }), {}))
          .sort((first, second) => second[1] - first[1]).slice(0, 12),
        adjacentOrigins: result.adjacent.map((day) => ({ date: day.date, origins: day.origins })),
      }));
    }
  }, 60000);
});
