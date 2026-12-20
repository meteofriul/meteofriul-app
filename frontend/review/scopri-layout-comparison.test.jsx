import { renderToStaticMarkup } from "react-dom/server";
import { JSDOM } from "jsdom";
import { describe, expect, it } from "vitest";

import { FIXED_FVG_PLACES } from "../src/data/fvgPlaces";
import { buildDiscoverViewModel } from "../src/features/discover/discoverViewModel";
import { getPilotWhyContentForDate } from "../src/features/discover/pilotWhyContent";
import { Proposal } from "./scopri-layout-comparison";

const place = FIXED_FVG_PLACES.pordenone;
const location = {
  ...place,
  city: place.name,
  region: "Friuli Venezia Giulia",
  countryCode: "IT",
  source: "manual",
};

describe("Scopri comparison preview", () => {
  it.each(["it", "fur"])("shows the real Why and municipality record in %s", language => {
    const model = buildDiscoverViewModel({ language, location, municipalityLocation: location, today: new Date() });
    const why = getPilotWhyContentForDate(language, new Date());
    const document = new JSDOM(renderToStaticMarkup(<Proposal language={language} placeId="pordenone" />))
      .window.document;
    const content = document.body.textContent;

    expect(why.question).toBeTruthy();
    expect(content).toContain(why.question);
    expect(model.focus?.title).toBeTruthy();
    expect(content).toContain(model.focus.title);
    const options = [...document.querySelectorAll('.review-index option:not([value=""])')];
    expect(options.length).toBeGreaterThan(3);
    for (const option of options) {
      const target = document.getElementById(`review-${option.value}`);
      expect(target?.textContent.trim()).toBeTruthy();
    }
  });

  it.each(["pordenone", "udine", "trieste", "gorizia"])("does not link to an empty rubric for %s", placeId => {
    const document = new JSDOM(renderToStaticMarkup(<Proposal language="it" placeId={placeId} />))
      .window.document;
    for (const option of document.querySelectorAll('.review-index option:not([value=""])')) {
      const target = document.getElementById(`review-${option.value}`);
      expect(target?.textContent.trim()).toBeTruthy();
    }
  });
});
