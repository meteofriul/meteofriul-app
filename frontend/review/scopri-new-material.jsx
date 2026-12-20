import { useState } from "react";
import { createRoot } from "react-dom/client";

import "../src/ui/index.css";
import drafts from "./scopriNewMaterialDrafts.json";
import oldCandidates from "./ostermannFrequentNarrativeDraftsTranche08.json";
import { getDiscoverTypeLabel } from "../src/copy/discoverCopy";
import { buildDiscoverViewModel } from "../src/features/discover/discoverViewModel";
import { PilotDiscoverCard } from "../src/features/discover/PilotDiscoverCard";
import { baseDiscoverRecords, hayTrialDiscoverRecords, marchEarlyTrialDiscoverRecords } from "./scopriSeasonalScenario";

const location = { city: "Pordenone", province: "Pordenone", region: "Friuli Venezia Giulia" };
const reviewDates = {
  "review-march-magredis-vine": "2026-03-09",
  "review-march-work": "2026-03-21",
  "review-april-silkworms": "2026-04-02",
  "review-july-carved-harvest": "2026-07-23",
  "review-july-claut-hay": "2026-07-22",
  "review-september-stores": "2026-09-05",
};
const query = new URLSearchParams(globalThis.location?.search);
const requestedId = query.get("card");
const initialId = drafts.some(record => record.id === requestedId) ? requestedId : drafts[0].id;
const requestedDate = query.get("date");
const validRequestedDate = /^202[67]-(0[1-9]|1[0-2])-([0-2]\d|3[01])$/u.test(requestedDate || "")
  && new Date(`${requestedDate}T12:00:00Z`).toISOString().slice(0, 10) === requestedDate;
const initialDate = validRequestedDate
  ? requestedDate : reviewDates[initialId] || "2026-04-02";

function archiveOn(date, language, sourceRecords) {
  return buildDiscoverViewModel({ today: date, location, language, sourceRecords })
    .sections.find((section) => section.id === "archive")?.cards[0];
}

function toCard(record, language) {
  const type = record.id === "review-july-rain-ritual" ? "rito"
    : record.id === "review-april-silkworms" ? "vita_quotidiana"
      : ["review-september-stores", "review-july-carved-harvest", "review-july-claut-hay"].includes(record.id) ? "agricoltura" : "calendario";
  return {
    id: record.id,
    title: record.title[language],
    text: record.text[language],
    type,
    typeLabel: getDiscoverTypeLabel(type, language),
    seasonLabel: record.period[language],
  };
}

export function Review() {
  const [language, setLanguage] = useState("it");
  const [selectedId, setSelectedId] = useState(initialId);
  const [previewDate, setPreviewDate] = useState(initialDate);
  const selected = drafts.find((record) => record.id === selectedId) || drafts[0];
  const previous = oldCandidates.find((record) => record.id === selected.replacesCandidateId);
  const isFur = language === "fur";
  const baselineArchive = selected.calendarProposal ? archiveOn(previewDate, language, baseDiscoverRecords) : null;
  const trialRecords = selected.id === "review-march-magredis-vine"
    ? marchEarlyTrialDiscoverRecords : hayTrialDiscoverRecords;
  const proposedArchive = selected.calendarProposal ? archiveOn(previewDate, language, trialRecords) : null;

  function chooseRecord(id) {
    setSelectedId(id);
    if (reviewDates[id]) setPreviewDate(reviewDates[id]);
  }

  return <main className="review-shell mf-tab-page--discover">
    <header className="review-header">
      <small>Meteo Friûl · Scopri</small>
      <h1>Nuove storie dalle fonti</h1>
      <p>Racconti per marzo, aprile, luglio e settembre, una proposta sui riti della pioggia e la correzione della bozza su San Giorgio. Per luglio ci sono due racconti distinti: la pietra di Coderno e la fienagione a Claut. Sono bozze IT/FUR: nessuna è collegata al catalogo dell’app.</p>
      <a href="/review/scopri-narrative.html">Vai alla revisione delle schede precedenti</a>
    </header>
    <div className="review-controls">
      <label htmlFor="review-card">Proposta
        <select id="review-card" value={selected.id} onChange={(event) => chooseRecord(event.target.value)}>
          {drafts.map((record) => <option key={record.id} value={record.id}>{record.title[language]}</option>)}
        </select>
      </label>
      <button type="button" onClick={() => setLanguage(isFur ? "it" : "fur")}>{isFur ? "Italiano" : "Furlan"}</button>
    </div>
    <p className="review-note">{selected.section[language]}. {selected.reviewNote[language]} Testo da rivedere: la bozza non cambia la rotazione dell’app.</p>
    {previous ? <section className="review-section mf-discover-view mf-discover-view--editorial">
      <h2>Bozza precedente da sostituire</h2>
      <PilotDiscoverCard card={{ id: previous.id, title: previous.title[language], text: previous.text[language], type: "calendario", typeLabel: isFur ? "Calendari" : "Calendario", seasonLabel: previous.seasons.join(", ") }} sectionId="traditions" sourceLabel="Ostermann 1894" language={language} />
    </section> : null}
    <section className="review-section mf-discover-view mf-discover-view--editorial">
      <h2>Nuova proposta</h2>
      <PilotDiscoverCard card={toCard(selected, language)} sectionId="traditions" sourceLabel={selected.source.label} language={language} />
    </section>
    <div className="review-source">
      <p><strong>{isFur ? "Font" : "Fonte"}:</strong> <a href={selected.source.url} target="_blank" rel="noreferrer">{selected.source.label}</a></p>
      <p>{isFur ? "Il test e la colocazion te rotazion a son ancjemò di aprovâ." : "Testo e collocazione nella rotazione sono ancora da approvare."}</p>
    </div>
    {selected.calendarProposal ? <section className="review-section mf-discover-view mf-discover-view--editorial">
      <h2>Confronto della rotazione Scopri</h2>
      <p>Selezione dell’Archivio nella data scelta. Le proposte di calendario sono aggiunte solo in memoria per questo confronto; nell’app resta la versione attuale.</p>
      <div className="review-controls"><label htmlFor="review-date">Giorno simulato
        <input id="review-date" type="date" min="2026-01-01" max="2027-12-31" value={previewDate} onChange={(event) => setPreviewDate(event.target.value)} />
      </label></div>
      <h2>Oggi nel catalogo</h2>
      {baselineArchive ? <PilotDiscoverCard card={baselineArchive} sectionId="archive" sourceLabel={baselineArchive.sourceLabel} language={language} /> : null}
      <h2>Con la proposta</h2>
      {proposedArchive ? <PilotDiscoverCard card={{ ...proposedArchive, id: `comparison-${proposedArchive.id}` }} sectionId="archive" sourceLabel={proposedArchive.sourceLabel} language={language} /> : null}
    </section> : null}
  </main>;
}

createRoot(document.getElementById("root")).render(<Review />);
