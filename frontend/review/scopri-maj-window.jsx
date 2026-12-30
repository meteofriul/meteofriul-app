import { useState } from "react";
import { createRoot } from "react-dom/client";

import "../src/ui/index.css";
import { buildDiscoverViewModel } from "../src/features/discover/discoverViewModel";
import { PilotDiscoverCard } from "../src/features/discover/PilotDiscoverCard";
import { getMajWeekendDates, getMajPreviousWindowRecords, getMajWeekendReviewRecords } from "./scopriMajWeekendScenario";
import { baseDiscoverRecords } from "./scopriSeasonalScenario";

const location = { city: "Pordenone", province: "Pordenone", region: "Friuli Venezia Giulia" };
const majId = "institutional-archive-maj-lucinico";
const majRecord = baseDiscoverRecords.find((record) => record.id === majId);
const previewDates = [2026, 2027].flatMap(dayLabels);
const requestedDate = new URLSearchParams(globalThis.location?.search).get("date");
const initialDate = previewDates.includes(requestedDate) ? requestedDate : "2026-05-03";

function archiveOn(isoDate, language, sourceRecords) {
  return buildDiscoverViewModel({
    today: new Date(`${isoDate}T12:00:00Z`), location, language, sourceRecords,
  }).sections.find((section) => section.id === "archive")?.cards[0];
}

function comparisonFor(isoDate, language) {
  const date = new Date(`${isoDate}T12:00:00Z`);
  return {
    current: archiveOn(isoDate, language, getMajPreviousWindowRecords(baseDiscoverRecords)),
    weekend: archiveOn(isoDate, language, getMajWeekendReviewRecords(date, baseDiscoverRecords)),
  };
}

function dayLabels(year) {
  return Array.from({ length: 8 }, (_, offset) => {
    const date = new Date(Date.UTC(year, 3, 30 + offset, 12));
    return date.toISOString().slice(0, 10);
  });
}

export function Review() {
  const [language, setLanguage] = useState("it");
  const [selectedDate, setSelectedDate] = useState(initialDate);
  const year = Number(selectedDate.slice(0, 4));
  const isFur = language === "fur";
  const { current, weekend } = comparisonFor(selectedDate, language);
  const [saturday, sunday] = getMajWeekendDates(year).map((date) => date.toISOString().slice(0, 10));

  return <main className="review-shell mf-tab-page--discover">
    <header className="review-header">
      <small>Meteo Friûl · Scopri · anteprima</small>
      <h1>Il Maj di Lucinico nella rotazione</h1>
      <p>La scheda racconta il rito documentato il 5 e 6 maggio 1973. La fonte indica la prima domenica di maggio come ricorrenza annuale. Qui confrontiamo la vecchia finestra 30 aprile–7 maggio con la nuova selezione per il sabato precedente e la domenica.</p>
    </header>
    <p className="review-note">La nuova regola è nel catalogo locale del ramo Scopri; l’app distribuita non è cambiata. Il testo IT/FUR approvato resta identico.</p>
    <div className="review-controls">
      <label htmlFor="review-date">Giorno da confrontare
        <select id="review-date" value={selectedDate} onChange={(event) => setSelectedDate(event.target.value)}>
          {previewDates.map((date) => <option key={date} value={date}>{date}</option>)}
        </select>
      </label>
      <button type="button" onClick={() => setLanguage(isFur ? "it" : "fur")}>{isFur ? "Italiano" : "Furlan"}</button>
    </div>
    <p>Nel {year}, il fine settimana della prima domenica di maggio cade il <strong>{saturday}–{sunday}</strong>.</p>
    <section className="review-section mf-discover-view mf-discover-view--editorial">
      <h2>Prima · {selectedDate}</h2>
      {current ? <PilotDiscoverCard card={current} sectionId="archive" sourceLabel={current.sourceLabel} language={language} /> : null}
      <h2>Ora sul ramo Scopri · {selectedDate}</h2>
      {weekend ? <PilotDiscoverCard card={{ ...weekend, id: `review-${weekend.id}` }} sectionId="archive" sourceLabel={weekend.sourceLabel} language={language} /> : null}
    </section>
    <section className="review-section">
      <h2>Dal 30 aprile al 7 maggio</h2>
      <div className="review-table-wrap"><table className="review-table">
        <thead><tr><th>Data</th><th>Prima</th><th>Ora sul ramo</th></tr></thead>
        <tbody>{dayLabels(year).map((isoDate) => {
          const row = comparisonFor(isoDate, language);
          return <tr key={isoDate} className={isoDate === selectedDate ? "selected" : ""}>
            <td><button className="day-button" type="button" onClick={() => setSelectedDate(isoDate)}>{isoDate.slice(5)}</button></td>
            <td>{row.current?.id === majId ? <strong>{row.current.title}</strong> : row.current?.title}</td>
            <td>{row.weekend?.id === majId ? <strong>{row.weekend.title}</strong> : row.weekend?.title}</td>
          </tr>;
        })}</tbody>
      </table></div>
    </section>
    <div className="review-source">Fonte della scheda: <a href={majRecord.source.url} target="_blank" rel="noreferrer">{majRecord.source.label}</a>. Il confronto usa il testo già approvato IT/FUR; valuta solo la rotazione.</div>
  </main>;
}

createRoot(document.getElementById("root")).render(<Review />);
