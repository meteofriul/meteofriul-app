import { useState } from "react";
import { createRoot } from "react-dom/client";
import { CalendarDays, Sprout } from "lucide-react";

import "../src/ui/index.css";
import { getUiShellCopy } from "../src/app/uiShellCopy";
import { FIXED_FVG_PLACES } from "../src/data/fvgPlaces";
import { buildAlmanacViewModel } from "../src/features/almanac/almanacViewModel";
import { DiscoverCard, DiscoverView, OtherSaints } from "../src/features/discover/DiscoverView";
import { buildDiscoverViewModel } from "../src/features/discover/discoverViewModel";
import { buildPilotCalendarSummary } from "../src/features/discover/pilotCalendarSummary";
import { buildPilotDiscoverCulture } from "../src/features/discover/pilotDiscoverSections";
import { getPilotMunicipalityContext } from "../src/features/discover/pilotMunicipalityContext";
import { getPilotWhyContentForDate } from "../src/features/discover/pilotWhyContent";
import { PilotWhyCard } from "../src/features/discover/PilotWhyCard";

const places = ["pordenone", "udine", "trieste", "gorizia"];
const params = new URLSearchParams(globalThis.location?.search);

function selectedLocation(placeId) {
  const place = FIXED_FVG_PLACES[placeId] || FIXED_FVG_PLACES.pordenone;
  return {
    ...place,
    city: place.name,
    region: "Friuli Venezia Giulia",
    countryCode: "IT",
    source: "manual",
  };
}

export function CalendarCard({ calendar, language }) {
  return <section className="mf-discover-section" aria-labelledby="proposal-calendar-title">
    <div className="mf-discover-calendar-heading">
      <h2 id="proposal-calendar-title">{language === "fur" ? "Calendari" : "Calendario"}</h2>
      <p className="mf-discover-calendar-heading__meta">{calendar.seasonLabel} · {calendar.dayProgressLabel}</p>
    </div>
    <article className="mf-discover-calendar mf-discover-calendar--pilot">
      <header className="mf-discover-calendar__static-heading">
        <CalendarDays aria-hidden="true" size={22} />
        <span>
          <span className="mf-discover-card__meta"><span>{calendar.saint.title}</span><span>{calendar.dayLabel}</span></span>
          <strong className="mf-discover-calendar__date mf-discover-calendar__saint">{calendar.saint.label}</strong>
          {calendar.saint.body ? <span className="mf-discover-calendar__brief">{calendar.saint.body}</span> : null}
          {calendar.saint.nameDays.length ? <span className="mf-discover-calendar__namedays">
            {language === "fur" ? calendar.saint.nameDayLabel : "Buon onomastico a"}: {calendar.saint.nameDays.join(" · ")}
          </span> : null}
        </span>
      </header>
      {calendar.saint.otherSaints.length ? <div className="mf-discover-calendar__content">
        <OtherSaints saint={calendar.saint} language={language} />
      </div> : null}
    </article>
  </section>;
}

export function ModelSection({ section, model, language }) {
  if (!section?.cards?.length) return null;
  return <section className="mf-discover-section" aria-labelledby={`proposal-${section.id}`}>
    <h2 id={`proposal-${section.id}`}>{section.title}</h2>
    <div className="mf-discover-grid">
      {section.cards.map(card => <DiscoverCard
        key={card.id}
        card={card}
        language={language}
        sectionId={section.id}
        furPendingLabel={model.copy.furPending}
        municipalityMilestonesTitle={model.copy.municipalityMilestonesTitle}
      />)}
    </div>
  </section>;
}

export function Proposal({ language, placeId }) {
  const today = new Date();
  const activeLocation = selectedLocation(placeId);
  const municipalityContext = getPilotMunicipalityContext({ activeLocation });
  const model = buildDiscoverViewModel({
    language,
    location: activeLocation,
    municipalityLocation: municipalityContext?.location || null,
    today,
  });
  const calendar = buildPilotCalendarSummary(buildAlmanacViewModel({
    date: today, now: today, language, location: activeLocation,
  }));
  const sections = [...model.sections].sort((a, b) => {
    const order = ["today-memory", "local-memory-secondary", "traditional-sayings", "rituals", "archive"];
    return order.indexOf(a.id) - order.indexOf(b.id);
  });
  const section = id => sections.find(item => item.id === id);
  const excludedCards = [
    model.focus,
    ...sections.filter(item => !["traditional-sayings", "rituals", "archive"].includes(item.id)).flatMap(item => item.cards),
  ].filter(Boolean);
  const culture = buildPilotDiscoverCulture({ calendar, sections, language, copy: model.copy, excludedCards });
  const hasMemories = Boolean(section("today-memory")?.cards.length || section("local-memory-secondary")?.cards.length);
  const index = [
    { id: "calendar", label: "Calendario", visible: true },
    { id: "why", label: "I perché", visible: true },
    { id: "place", label: model.focus?.visualKind === "municipality" ? "Comune" : "In primo piano", visible: Boolean(model.focus) },
    { id: "memories", label: "Memorie", visible: hasMemories },
    { id: "sayings", label: "Si diceva che…", visible: culture.sayings.cards.length > 0 },
    { id: "traditions", label: "Tradizioni", visible: culture.traditions.cards.length > 0 },
    { id: "earth", label: "Consiglio della terra", visible: culture.earth.items.length > 0 },
  ].filter(item => item.visible);

  return <main className="mf-tab-page mf-tab-page--discover review-proposal">
    <nav className="review-index" aria-label="Indice delle rubriche di Scopri">
      <label htmlFor="review-jump">Vai a una rubrica</label>
      <select id="review-jump" defaultValue="" onChange={event => {
        document.getElementById(`review-${event.target.value}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
        event.target.value = "";
      }}>
        <option value="" disabled>Scegli una rubrica</option>
        {index.map(item => <option value={item.id} key={item.id}>{item.label}</option>)}
      </select>
    </nav>
    <div className="mf-discover-view mf-discover-view--editorial">
      <div className="review-rubric" id="review-calendar">
        <CalendarCard calendar={calendar} language={language} />
      </div>
      <div className="review-rubric" id="review-why">
        <PilotWhyCard content={getPilotWhyContentForDate(language, today)} />
      </div>
      {model.focus ? <div className="review-rubric" id="review-place">
        <section className="mf-discover-focus" aria-labelledby="proposal-focus-title">
          <h2 className="mf-discover-focus__label" id="proposal-focus-title">
            {model.focus.visualKind === "municipality" ? model.copy.selectedMunicipalitySectionTitle : model.focusTitle}
          </h2>
          <DiscoverCard
            card={model.focus}
            language={language}
            featured
            furPendingLabel={model.copy.furPending}
            internalLabel={model.focus.visualKind === "municipality" ? model.copy.municipalityKicker : ""}
            municipalityMilestonesTitle={model.copy.municipalityMilestonesTitle}
          />
        </section>
      </div> : null}
      {hasMemories ? <div className="review-rubric" id="review-memories">
        <ModelSection section={section("today-memory")} model={model} language={language} />
        <ModelSection section={section("local-memory-secondary")} model={model} language={language} />
      </div> : null}
      {culture.sayings.cards.length ? <div className="review-rubric" id="review-sayings">
        <ModelSection section={culture.sayings} model={model} language={language} />
      </div> : null}
      {culture.traditions.cards.length ? <section className="mf-discover-section review-rubric" id="review-traditions" aria-labelledby="proposal-traditions-title">
        <h2 id="proposal-traditions-title">{culture.traditions.title}</h2>
        <div className="mf-discover-grid">
          {culture.traditions.cards.map(card => <DiscoverCard key={card.id} card={card} sectionId="traditions" language={language} furPendingLabel={model.copy.furPending} />)}
        </div>
      </section> : null}
      {culture.earth.items.length ? <section className="review-rubric" id="review-earth" aria-labelledby="proposal-earth-title">
        <aside className="mf-discover-earth-tip">
          <h3 id="proposal-earth-title"><Sprout size={18} aria-hidden="true" />{culture.earth.title}</h3>
          <ul role="list">{culture.earth.items.map(item => <li key={item}>{item}</li>)}</ul>
        </aside>
      </section> : null}
      <p className="mf-discover-source">{model.sourceLine}</p>
    </div>
  </main>;
}

export function Comparison() {
  const [language, setLanguage] = useState("it");
  const [placeId, setPlaceId] = useState("pordenone");
  const dateLabel = new Intl.DateTimeFormat("it-IT", { dateStyle: "full" }).format(new Date());
  const paneUrl = pane => {
    const search = new URLSearchParams({ pane, language, place: placeId });
    return `/review/scopri-layout-comparison.html?${search}`;
  };

  return <main className="review-comparison">
    <header className="review-header">
      <span className="review-eyebrow">Meteo Friûl · anteprima di Scopri</span>
      <h1>Stesse schede, due modi di trovarle</h1>
      <p>Confronta Scopri attuale con una pagina che permette di raggiungere subito ogni rubrica. Le voci compaiono solo quando hanno contenuto. Le due viste leggono il catalogo reale dell’app.</p>
      <div className="review-facts"><span>{dateLabel}</span><span>Catalogo attuale</span><span>Nessuna modifica all’app</span></div>
    </header>
    <div className="review-controls">
      <label>Lingua delle schede
        <select value={language} onChange={event => setLanguage(event.target.value)}>
          <option value="it">Italiano</option><option value="fur">Furlan</option>
        </select>
      </label>
      <label>Comune per il confronto
        <select value={placeId} onChange={event => setPlaceId(event.target.value)}>
          {places.map(id => <option value={id} key={id}>{FIXED_FVG_PLACES[id].name}</option>)}
        </select>
      </label>
    </div>
    <div className="review-columns">
      <section className="review-column">
        <div className="review-column-heading"><span>01</span><div><h2>Scopri attuale</h2><p>Componente usato nell’app, con le schede in sequenza.</p></div></div>
        <iframe title="Scopri attuale" src={paneUrl("current")} />
      </section>
      <section className="review-column">
        <div className="review-column-heading"><span>02</span><div><h2>Scopri con rubriche</h2><p>Tutte le schede visibili, con un solo comando per raggiungere una rubrica.</p></div></div>
        <iframe title="Proposta Scopri con rubriche" src={paneUrl("proposal")} />
      </section>
    </div>
    <p className="review-footnote">La selezione cambia con il giorno, il comune e la lingua come nell’app. Il menu è una proposta di navigazione; le sue etichette sono ancora in italiano. Schede, testi e fonti restano quelli attuali.</p>
  </main>;
}

export function App() {
  const pane = params.get("pane");
  const language = params.get("language") === "fur" ? "fur" : "it";
  const placeId = places.includes(params.get("place")) ? params.get("place") : "pordenone";
  if (!pane) return <Comparison />;
  const activeLocation = selectedLocation(placeId);
  if (pane === "current") return <div className="review-embed">
    <DiscoverView activeLocation={activeLocation} municipalityLocation={activeLocation} language={language} copy={getUiShellCopy(language)} />
  </div>;
  return <div className="review-embed"><Proposal language={language} placeId={placeId} /></div>;
}

const root = globalThis.document?.getElementById("root");
if (root) createRoot(root).render(<App />);
