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
    const today = new JSDOM(renderToStaticMarkup(<Proposal language={language} placeId="pordenone" />))
      .window.document.body.textContent;
    const near = new JSDOM(renderToStaticMarkup(<Proposal language={language} placeId="pordenone" initialGroup="near" />))
      .window.document.body.textContent;

    expect(why.question).toBeTruthy();
    expect(today).toContain(why.question);
    expect(model.focus?.title).toBeTruthy();
    expect(near).toContain(model.focus.title);
  });
});
