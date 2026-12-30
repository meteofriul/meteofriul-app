import { useState } from "react";
import { createRoot } from "react-dom/client";

import "../src/ui/index.css";
import { getDiscoverTypeLabel } from "../src/copy/discoverCopy";
import { buildDiscoverViewModel } from "../src/features/discover/discoverViewModel";
import { PilotDiscoverCard } from "../src/features/discover/PilotDiscoverCard";
import {
  clautArchive, currentDiscoverRecords, farraArchive, magredisArchive, oldSanGiorgio,
  sanGiuseppeArchive, septemberArchive,
} from "./scopriSeasonalScenario";

const location = { city: "Pordenone", province: "Pordenone", region: "Friuli Venezia Giulia" };
const promoted = [
  "institutional-archive-coderno-mietitura-pilacorte",
  "institutional-ritual-pioggia-tra-madonis",
  "institutional-archive-san-giorgio-san-marco",
].map((id) => currentDiscoverRecords.find((record) => record.id === id));
const reviewCards = [farraArchive, magredisArchive, sanGiuseppeArchive,
  clautArchive, septemberArchive, ...promoted];
const archiveLabels = {
  [farraArchive.id]: { name: "Farra", period: { it: "1–30 aprile", fur: "1–30 di Avrîl" } },
  [magredisArchive.id]: { name: "Magredis", period: { it: "1–18 marzo", fur: "1–18 di Març" } },
  [sanGiuseppeArchive.id]: { name: "San Giuseppe", period: { it: "19–31 marzo", fur: "19–31 di Març" } },
  [clautArchive.id]: { name: "Claut", period: { it: "21 luglio – 10 agosto", fur: "21 di Lui – 10 di Avost" } },
  [septemberArchive.id]: { name: "settembre", period: { it: "1–30 settembre", fur: "1–30 di Setembar" } },
  [promoted[0].id]: { name: "Coderno", period: { it: "giugno e luglio", fur: "Jugn e Lui" } },
  [promoted[1].id]: { name: "Pioggia", sectionId: "rituals",
    period: { it: "16 luglio e 15 agosto", fur: "16 di Lui e 15 di Avost" } },
  [promoted[2].id]: { name: "San Giorgio", period: { it: "23 aprile", fur: "23 di Avrîl" } },
};
const reviewDates = {
  [magredisArchive.id]: "2026-03-02",
  [sanGiuseppeArchive.id]: "2027-03-19",
  [farraArchive.id]: "2026-04-01",
  [promoted[0].id]: findFirstCodernoDate(),
  [promoted[1].id]: "2026-07-16",
  [promoted[2].id]: "2026-04-23",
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

function findFirstCodernoDate() {
  for (let day = 0; day < 61; day += 1) {
    const date = new Date(Date.UTC(2026, 5, 1 + day, 12)).toISOString().slice(0, 10);
    if (cardOn(date, "it", "archive", currentDiscoverRecords)?.id === promoted[0].id) return date;
  }
  return "2026-06-01";
}

function toCard(record, language) {
  return {
    id: record.id,
    title: record.title[language],
    text: record.text[language],
    type: record.type,
    typeLabel: getDiscoverTypeLabel(record.type, language),
    seasonLabel: archiveLabels[record.id].period[language],
  };
}

export function Review() {
  const [language, setLanguage] = useState("it");
  const [selectedId, setSelectedId] = useState(initialId);
  const [previewDate, setPreviewDate] = useState(initialDate);
  const selected = reviewCards.find((record) => record.id === selectedId);
  const archived = archiveLabels[selected.id];
  const sectionId = archived.sectionId || "archive";
  const isFur = language === "fur";
  const sectionName = sectionId === "rituals"
    ? isFur ? "Rîts e crodincis" : "Riti e credenze"
    : isFur ? "Archivi e tradizions" : "Archivio e tradizioni";
  const recordsWithoutSelected = currentDiscoverRecords.filter((record) => record !== selected);
  if (selected.replacesCandidateId) recordsWithoutSelected.push(oldSanGiorgio);
  const baselineCard = cardOn(previewDate, language, sectionId, recordsWithoutSelected);
  const proposedCard = cardOn(previewDate, language, sectionId, currentDiscoverRecords);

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
    <p className="review-note">{isFur ? "Schede tal catalic dal ram locâl" : "Scheda nel catalogo del ramo locale"} · {archived.period[language]}</p>
    <section className="review-section mf-discover-view mf-discover-view--editorial">
      <h2>Scheda del catalogo</h2>
      <PilotDiscoverCard card={toCard(selected, language)} sectionId="traditions" sourceLabel={selected.source.label} language={language} />
    </section>
    <div className="review-source">
      <p><strong>{isFur ? "Font" : "Fonte"}:</strong> <a href={selected.source.url} target="_blank" rel="noreferrer">{selected.source.label}</a></p>
    </div>
    <section className="review-section mf-discover-view mf-discover-view--editorial">
      <h2>Confronto della rotazione Scopri</h2>
      <p>Selezione di {sectionName} con e senza la scheda di {archived.name}.</p>
      <div className="review-controls"><label htmlFor="review-date">Giorno simulato
        <input id="review-date" type="date" min="2026-01-01" max="2027-12-31" value={previewDate} onChange={(event) => setPreviewDate(event.target.value)} />
      </label></div>
      <h2>Senza la scheda di {archived.name}</h2>
      {baselineCard ? <PilotDiscoverCard card={baselineCard} sectionId={sectionId} sourceLabel={baselineCard.sourceLabel} language={language} />
        : <p>{isFur ? "Nissune schede selezionade in cheste sezion." : "Nessuna scheda selezionata in questa sezione."}</p>}
      <h2>Nel catalogo del ramo</h2>
      {proposedCard ? <PilotDiscoverCard card={{ ...proposedCard, id: `comparison-${proposedCard.id}` }} sectionId={sectionId} sourceLabel={proposedCard.sourceLabel} language={language} />
        : <p>{isFur ? "Nissune schede selezionade in cheste sezion." : "Nessuna scheda selezionata in questa sezione."}</p>}
    </section>
  </main>;
}

createRoot(document.getElementById("root")).render(<Review />);
