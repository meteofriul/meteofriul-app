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
    const links = [...document.querySelectorAll(".review-index a")];
    expect(links.length).toBeGreaterThan(3);
    for (const link of links) {
      const target = document.querySelector(link.getAttribute("href"));
      expect(target?.textContent.trim()).toBeTruthy();
    }
  });

  it.each(["pordenone", "udine", "trieste", "gorizia"])("does not link to an empty rubric for %s", placeId => {
    const document = new JSDOM(renderToStaticMarkup(<Proposal language="it" placeId={placeId} />))
      .window.document;
    for (const link of document.querySelectorAll(".review-index a")) {
      const target = document.querySelector(link.getAttribute("href"));
      expect(target?.textContent.trim()).toBeTruthy();
    }
  });
});
