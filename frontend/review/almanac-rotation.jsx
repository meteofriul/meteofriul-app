import { useState } from "react";
import { createRoot } from "react-dom/client";

import "../src/ui/index.css";
import { getDiscoverSeasonLabel, getDiscoverTypeLabel } from "../src/copy/discoverCopy";
import { pickDailyTradition } from "../src/domain/almanac/almanacData";
import { getApprovedDiscoverStory } from "../src/domain/discover/discoverStoryApproval";
import { PilotDiscoverCard } from "../src/features/discover/PilotDiscoverCard";

const weatherCases = {
  none: null,
  clear: { condition: "sereno", temperature: 12, windSpeed: 4 },
  rain: { condition: "pioggia", temperature: 8, windSpeed: 4 },
  wind: { condition: "vento forte", temperature: 8, windSpeed: 35 },
  snow: { condition: "neve", temperature: 0, windSpeed: 4 },
};

function category(item) {
  if (item?.recurrence === "weather") return "Racconto storico";
  if (item?.recurrence === "fixed_date" || item?.recurrence === "movable_date") return "Data precisa";
  if (item?.dateRanges?.length) return "Periodo";
  return "Rotazione";
}

export function RotationPreview() {
  const [startDate, setStartDate] = useState("2027-03-01");
  const [weatherCase, setWeatherCase] = useState("none");
  const [language, setLanguage] = useState("it");
  const weather = weatherCases[weatherCase];
  const rows = Array.from({ length: 14 }, (_, offset) => {
    const date = new Date(`${startDate || "2027-03-01"}T12:00:00`);
    date.setDate(date.getDate() + offset);
    return { date, item: pickDailyTradition(date, weather) };
  });
  const first = rows[0]?.item;
  const story = getApprovedDiscoverStory(first, language);
  const card = first ? {
    id: first.id,
    title: story?.title || first.title?.[language] || first.title?.it,
    text: story?.body || first.appShort?.[language] || first.text?.[language] || first.appShort?.it,
    type: first.type,
    typeLabel: getDiscoverTypeLabel(first.type, language),
    seasonLabel: getDiscoverSeasonLabel(first.seasons?.[0] || "all", language),
  } : null;

  return <main className="rotation-shell mf-tab-page--discover">
    <header className="rotation-header">
      <small>Meteo Friûl · Scopri</small>
      <h1>Come ruotano le tradizioni</h1>
      <p>Anteprima locale della regola proposta per l'Almanacco. Scegli una data e confronta le condizioni simulate: un segno popolare non viene dedotto dal meteo del giorno. La scheda mostra il testo che Scopri usa oggi: racconto esteso se revisionato, altrimenti frase breve.</p>
    </header>
    <div className="rotation-controls">
      <label htmlFor="rotation-date">Primo giorno
        <input id="rotation-date" type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} />
      </label>
      <label htmlFor="rotation-weather">Contesto meteo di confronto
        <select id="rotation-weather" value={weatherCase} onChange={(event) => setWeatherCase(event.target.value)}>
          <option value="none">Senza dati meteo</option>
          <option value="clear">Sereno</option>
          <option value="rain">Pioggia</option>
          <option value="wind">Vento</option>
          <option value="snow">Neve</option>
        </select>
      </label>
      <button type="button" onClick={() => setLanguage(language === "it" ? "fur" : "it")}>{language === "it" ? "Furlan" : "Italiano"}</button>
    </div>
    <p className="rotation-note">Prova non pubblicata. Le schede restano disponibili e ruotano come racconti storici; cambiare il meteo non inventa un alone, un arcobaleno o altri segni non osservati. Le date precise hanno sempre precedenza.</p>
    <section className="rotation-section mf-discover-view mf-discover-view--editorial">
      <h2>Scheda del primo giorno</h2>
      {first ? <p className="rotation-story-status">{story ? "Racconto esteso in Scopri" : "Solo testo breve in Scopri: revisione narrativa ancora da fare"}</p> : null}
      {card ? <PilotDiscoverCard card={card} sectionId="traditions" sourceLabel="Ostermann 1894" language={language} /> : null}
    </section>
    <section className="rotation-section">
      <h2>Prossimi 14 giorni</h2>
      <div className="rotation-list">{rows.map(({ date, item }) => {
        const rowStory = getApprovedDiscoverStory(item, language);
        return <div className="rotation-row" key={date.toISOString()}>
          <span>{new Intl.DateTimeFormat(language === "fur" ? "fur-IT" : "it-IT", { day: "2-digit", month: "short" }).format(date)}</span>
          <strong>{rowStory?.title || item?.title?.[language] || item?.title?.it || "—"}</strong>
          <span>{category(item)} · {rowStory ? "Esteso" : "Breve"}</span>
        </div>;
      })}</div>
    </section>
  </main>;
}

createRoot(document.getElementById("root")).render(<RotationPreview />);
