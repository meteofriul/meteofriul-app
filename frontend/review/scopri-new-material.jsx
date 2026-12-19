import { useState } from "react";
import { createRoot } from "react-dom/client";

import "../src/ui/index.css";
import drafts from "./scopriNewMaterialDrafts.json";
import oldCandidates from "./ostermannFrequentNarrativeDraftsTranche08.json";
import { getDiscoverTypeLabel } from "../src/copy/discoverCopy";
import { PilotDiscoverCard } from "../src/features/discover/PilotDiscoverCard";

function toCard(record, language) {
  const type = record.id === "review-july-rain-ritual" ? "rito"
    : record.id === "review-september-stores" ? "agricoltura" : "calendario";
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
  const [selectedId, setSelectedId] = useState(drafts[0].id);
  const selected = drafts.find((record) => record.id === selectedId) || drafts[0];
  const previous = oldCandidates.find((record) => record.id === selected.replacesCandidateId);
  const isFur = language === "fur";

  return <main className="review-shell mf-tab-page--discover">
    <header className="review-header">
      <small>Meteo Friûl · Scopri</small>
      <h1>Nuove storie dalle fonti</h1>
      <p>Tre racconti per i mesi in cui l’Archivio ripete spesso le stesse schede, più una correzione della proposta su San Giorgio. Sono bozze IT/FUR: nessuna è collegata al catalogo dell’app.</p>
      <a href="/review/scopri-narrative.html">Vai alla revisione delle schede precedenti</a>
    </header>
    <div className="review-controls">
      <label htmlFor="review-card">Proposta
        <select id="review-card" value={selected.id} onChange={(event) => setSelectedId(event.target.value)}>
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
  </main>;
}

createRoot(document.getElementById("root")).render(<Review />);
