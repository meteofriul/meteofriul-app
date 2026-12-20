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
    expect(document.querySelector(".review-proposal nav")).toBeNull();
    expect(document.querySelector(".mf-discover-view")?.firstElementChild?.classList.contains("mf-discover-why")).toBe(true);
  });

  it.each(["pordenone", "udine", "trieste", "gorizia"])("shows only populated sections for %s", placeId => {
    const document = new JSDOM(renderToStaticMarkup(<Proposal language="it" placeId={placeId} />))
      .window.document;
    for (const section of document.querySelectorAll(".mf-discover-view > section")) {
      expect(section.textContent.trim()).toBeTruthy();
    }
  });
});
