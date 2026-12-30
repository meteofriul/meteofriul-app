import { useState } from "react";
import { createRoot } from "react-dom/client";

import "../src/ui/index.css";
import { buildPilotDiscoverCulture } from "../src/features/discover/pilotDiscoverSections";
import { buildPilotDiscoverSelection } from "../src/features/discover/pilotDiscoverSelection";
import { PilotDiscoverCard } from "../src/features/discover/PilotDiscoverCard";
import { getPilotWhyContentForDate } from "../src/features/discover/pilotWhyContent";
import { PilotWhyCard } from "../src/features/discover/PilotWhyCard";

const location = { city: "Pordenone", province: "Pordenone", region: "Friuli Venezia Giulia" };

function dayData(date, language) {
  const { model, almanac } = buildPilotDiscoverSelection({ today: date, location, language });
  const excludedCards = [
    model.focus,
    ...model.sections
      .filter((section) => !["traditional-sayings", "rituals", "archive"].includes(section.id))
      .flatMap((section) => section.cards),
  ].filter(Boolean);
  const culture = buildPilotDiscoverCulture({
    calendar: almanac, sections: model.sections, language, copy: model.copy, excludedCards,
  });
  return { date, dayLabel: almanac.dayLabel, culture,
    why: getPilotWhyContentForDate(language, date) };
}

export function Day({ day, language, repeatedIds }) {
  const { culture } = day;
  return <section className="review-day">
    <h2>{day.dayLabel} {day.date.getFullYear()}</h2>
    <h3>{culture.sayings.title}</h3>
    {culture.sayings.cards.map((card) => <PilotDiscoverCard key={card.id} card={card}
      sectionId="traditional-sayings" sourceLabel={card.sourceLabel} language={language} />)}
    <h3>{culture.traditions.title}</h3>
    {culture.traditions.cards.length ? culture.traditions.cards.map((card) => <div key={card.id}>
      {repeatedIds.has(card.id) ? <p className="review-meta">{language === "fur" ? "Ripetût dal dì prime" : "Ripetuto dal giorno prima"}</p> : null}
      <PilotDiscoverCard card={card} sectionId="traditions" sourceLabel={card.sourceLabel} language={language} />
    </div>) : <p className="review-empty">{language === "fur" ? "Nissun raccont in cheste date." : "Nessun racconto in questa data."}</p>}
    <h3>{culture.earth.title}</h3>
    {culture.earth.items.map((tip) => <p className="review-tip" key={tip}>{tip}</p>)}
    {day.why ? <details className="review-why">
      <summary>{day.why.rubric}: {day.why.question}</summary>
      <PilotWhyCard content={day.why} />
    </details> : null}
  </section>;
}

export function App() {
  const [dateKey, setDateKey] = useState("2026-01-06");
  const [language, setLanguage] = useState("it");
  const date = new Date(`${dateKey}T12:00:00`);
  const previous = new Date(date);
  previous.setDate(previous.getDate() - 1);
  const days = [dayData(previous, language), dayData(date, language)];
  const previousIds = new Set(days[0].culture.traditions.cards.map((card) => card.id));
  const repeatedIds = new Set(days[1].culture.traditions.cards
    .filter((card) => previousIds.has(card.id)).map((card) => card.id));
  return <main className="review-shell mf-discover-view--editorial">
    <header className="review-header">
      <h1>Scopri · racconti e Consiglio della terra</h1>
      <p>Anteprima delle schede realmente selezionate per due giorni consecutivi. Cambia data e lingua per controllare rotazione, testi e consigli mensili.</p>
    </header>
    <div className="review-controls">
      <label>Data <input type="date" value={dateKey} min="2026-01-01" max="2027-12-31" onChange={(event) => setDateKey(event.target.value)} /></label>
      <label>Lingua <select value={language} onChange={(event) => setLanguage(event.target.value)}>
        <option value="it">Italiano</option><option value="fur">Furlan</option>
      </select></label>
    </div>
    <div className="review-days">
      <Day day={days[0]} language={language} repeatedIds={new Set()} />
      <Day day={days[1]} language={language} repeatedIds={repeatedIds} />
    </div>
  </main>;
}

createRoot(document.getElementById("root")).render(<App />);
