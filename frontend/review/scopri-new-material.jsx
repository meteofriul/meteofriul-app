import { useState } from "react";
import { createRoot } from "react-dom/client";

import "../src/ui/index.css";
import drafts from "./scopriNewMaterialDrafts.json";
import oldCandidates from "./ostermannFrequentNarrativeDraftsTranche08.json";
import { getDiscoverTypeLabel } from "../src/copy/discoverCopy";
import { buildDiscoverViewModel } from "../src/features/discover/discoverViewModel";
import { PilotDiscoverCard } from "../src/features/discover/PilotDiscoverCard";
import {
  baseDiscoverRecords, clautArchive, farraArchive, getPendingDraftTrialRecords, magredisArchive,
  sanGiuseppeArchive, septemberArchive,
} from "./scopriSeasonalScenario";

const location = { city: "Pordenone", province: "Pordenone", region: "Friuli Venezia Giulia" };
const reviewCards = [farraArchive, magredisArchive, sanGiuseppeArchive, clautArchive, septemberArchive, ...drafts];
const archiveLabels = {
  [farraArchive.id]: { name: "Farra", period: { it: "1–30 aprile", fur: "1–30 di Avrîl" } },
  [magredisArchive.id]: { name: "Magredis", period: { it: "1–18 marzo", fur: "1–18 di Març" } },
  [sanGiuseppeArchive.id]: { name: "San Giuseppe", period: { it: "19–31 marzo", fur: "19–31 di Març" } },
  [clautArchive.id]: { name: "Claut", period: { it: "21 luglio – 10 agosto", fur: "21 di Lui – 10 di Avost" } },
  [septemberArchive.id]: { name: "settembre", period: { it: "1–30 settembre", fur: "1–30 di Setembar" } },
};
const reviewDates = {
  [magredisArchive.id]: "2026-03-02",
  [sanGiuseppeArchive.id]: "2027-03-19",
  [farraArchive.id]: "2026-04-01",
  "review-july-carved-harvest": "2026-06-04",
  "review-july-rain-ritual": "2026-07-16",
  "review-george-mark": "2026-04-23",
  [clautArchive.id]: "2026-07-22",
  [septemberArchive.id]: "2026-09-05",
};
const query = new URLSearchParams(globalThis.location?.search);
const requestedId = query.get("card");
const initialId = reviewCards.find((record) => record.id === requestedId || record.candidateId === requestedId)?.id
  || farraArchive.id;
const requestedDate = query.get("date");
const validRequestedDate = /^202[67]-(0[1-9]|1[0-2])-([0-2]\d|3[01])$/u.test(requestedDate || "")
  && new Date(`${requestedDate}T12:00:00Z`).toISOString().slice(0, 10) === requestedDate;
const initialDate = validRequestedDate
  ? requestedDate : reviewDates[initialId] || "2026-04-02";

function cardOn(date, language, sectionId, sourceRecords) {
  return buildDiscoverViewModel({ today: date, location, language, sourceRecords })
    .sections.find((section) => section.id === sectionId)?.cards[0];
}

function toCard(record, language) {
  const type = record.type || (record.id === "review-july-rain-ritual" ? "rito"
    : record.id === "review-july-carved-harvest" ? "agricoltura" : "calendario");
  return {
    id: record.id,
    title: record.title[language],
    text: record.text[language],
    type,
    typeLabel: getDiscoverTypeLabel(type, language),
    seasonLabel: (record.period || archiveLabels[record.id].period)[language],
  };
}

export function Review() {
  const [language, setLanguage] = useState("it");
  const [selectedId, setSelectedId] = useState(initialId);
  const [previewDate, setPreviewDate] = useState(initialDate);
  const selected = reviewCards.find((record) => record.id === selectedId);
  const archived = archiveLabels[selected.id];
  const hasCalendar = archived || selected.calendarProposal;
  const sectionId = selected.calendarProposal?.sectionId || "archive";
  const previous = oldCandidates.find((record) => record.id === selected.replacesCandidateId);
  const isFur = language === "fur";
  const sectionName = sectionId === "rituals"
    ? isFur ? "Rîts e crodincis" : "Riti e credenze"
    : isFur ? "Archivi e tradizions" : "Archivio e tradizioni";
  const recordsWithoutSelected = archived ? baseDiscoverRecords.filter((record) => record !== selected) : undefined;
  const baselineCard = hasCalendar ? cardOn(previewDate, language, sectionId, recordsWithoutSelected) : null;
  const proposedCard = hasCalendar
    ? cardOn(previewDate, language, sectionId, archived ? undefined : getPendingDraftTrialRecords(selected)) : null;

  function chooseRecord(id) {
    setSelectedId(id);
    if (reviewDates[id]) setPreviewDate(reviewDates[id]);
  }

  return <main className="review-shell mf-tab-page--discover">
    <header className="review-header">
      <small>Meteo Friûl · Scopri</small>
      <h1>Nuove storie dalle fonti</h1>
      <a href="/review/scopri-narrative.html">Vai alla revisione delle schede precedenti</a>
    </header>
    <div className="review-controls">
      <label htmlFor="review-card">Scheda
        <select id="review-card" value={selected.id} onChange={(event) => chooseRecord(event.target.value)}>
          {reviewCards.map((record) => <option key={record.id} value={record.id}>{record.title[language]}</option>)}
        </select>
      </label>
      <button type="button" onClick={() => setLanguage(isFur ? "it" : "fur")}>{isFur ? "Italiano" : "Furlan"}</button>
    </div>
    <p className="review-note">{archived
      ? `${isFur ? "Schede tal Archivi dal ram locâl" : "Scheda nell’Archivio del ramo locale"} · ${archived.period[language]}`
      : <>{selected.section[language]}. {selected.reviewNote[language]}</>}</p>
    {previous ? <section className="review-section mf-discover-view mf-discover-view--editorial">
      <h2>Bozza precedente da sostituire</h2>
      <PilotDiscoverCard card={{ id: previous.id, title: previous.title[language], text: previous.text[language], type: "calendario", typeLabel: isFur ? "Calendari" : "Calendario", seasonLabel: previous.seasons.join(", ") }} sectionId="traditions" sourceLabel="Ostermann 1894" language={language} />
    </section> : null}
    <section className="review-section mf-discover-view mf-discover-view--editorial">
      <h2>{archived ? "Scheda del catalogo" : "Nuova proposta"}</h2>
      <PilotDiscoverCard card={toCard(selected, language)} sectionId="traditions" sourceLabel={selected.source.label} language={language} />
    </section>
    <div className="review-source">
      <p><strong>{isFur ? "Font" : "Fonte"}:</strong> <a href={selected.source.url} target="_blank" rel="noreferrer">{selected.source.label}</a></p>
      {!archived ? <p>{isFur ? "Il test e la colocazion te rotazion a son ancjemò di aprovâ." : "Testo e collocazione nella rotazione sono ancora da approvare."}</p> : null}
    </div>
    {hasCalendar ? <section className="review-section mf-discover-view mf-discover-view--editorial">
      <h2>Confronto della rotazione Scopri</h2>
      <p>{archived ? `Selezione dell’Archivio con e senza la scheda di ${archived.name}.`
        : `Selezione di ${sectionName} nella data scelta. Le bozze sono aggiunte solo in memoria per questo confronto.`}</p>
      <div className="review-controls"><label htmlFor="review-date">Giorno simulato
        <input id="review-date" type="date" min="2026-01-01" max="2027-12-31" value={previewDate} onChange={(event) => setPreviewDate(event.target.value)} />
      </label></div>
      <h2>{archived ? `Senza la scheda di ${archived.name}` : "Nel catalogo del ramo"}</h2>
      {baselineCard ? <PilotDiscoverCard card={baselineCard} sectionId={sectionId} sourceLabel={baselineCard.sourceLabel} language={language} />
        : <p>{isFur ? "Nissune schede selezionade in cheste sezion." : "Nessuna scheda selezionata in questa sezione."}</p>}
      <h2>{archived ? "Nel catalogo del ramo" : "Con la proposta"}</h2>
      {proposedCard ? <PilotDiscoverCard card={{ ...proposedCard, id: `comparison-${proposedCard.id}` }} sectionId={sectionId} sourceLabel={proposedCard.sourceLabel} language={language} />
        : <p>{isFur ? "Nissune schede selezionade in cheste sezion." : "Nessuna scheda selezionata in questa sezione."}</p>}
    </section> : null}
  </main>;
}

createRoot(document.getElementById("root")).render(<Review />);
