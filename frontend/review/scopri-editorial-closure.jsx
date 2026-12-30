import { useState } from "react";
import { createRoot } from "react-dom/client";

import "../src/ui/index.css";
import { getDiscoverTypeLabel } from "../src/copy/discoverCopy";
import archive from "../src/data/discover/institutionalArchive.json";
import rituals from "../src/data/discover/institutionalRituals.json";
import { PilotDiscoverCard } from "../src/features/discover/PilotDiscoverCard";

const revisedIds = new Set([
  "institutional-archive-cartoline-lignano",
  "institutional-archive-pettini-osso-andreis",
  "institutional-archive-teche-racconti-popolari",
]);
const ids = [
  ...revisedIds,
  "institutional-archive-caffe-storici-trieste",
  "institutional-archive-carso-ghiacciaie-pietra",
  "institutional-ritual-winter-gift-bearers",
];
const recordsById = new Map([...archive, ...rituals].map((record) => [record.id, record]));

export function App() {
  const [language, setLanguage] = useState("it");
  return <main className="mf-discover-view--editorial">
    <header>
      <h1>Scopri · racconti rivisti</h1>
      <p>Anteprima dei testi del catalogo. Le prime tre schede sono state ampliate; le altre tre restano brevi per rispettare il contenuto delle fonti. La presenza in app dipende dalla data e dalla rotazione.</p>
      <a href="/review/scopri-rotation-earth.html">Controlla la rotazione per data</a>
    </header>
    <label>Lingua <select value={language} onChange={(event) => setLanguage(event.target.value)}>
      <option value="it">Italiano</option><option value="fur">Furlan</option>
    </select></label>
    <div className="cards">{ids.map((id) => {
      const record = recordsById.get(id);
      const card = {
        id: record.id,
        title: record.title[language],
        text: record.text[language],
        type: record.type,
        typeLabel: getDiscoverTypeLabel(record.type, language),
      };
      return <div className="review-card" key={id}>
        <small>{revisedIds.has(id) ? "Testo ampliato" : "Testo confermato"}</small>
        <PilotDiscoverCard card={card} sectionId="traditions" language={language}
          sourceLabel={record.source?.label} />
      </div>;
    })}</div>
  </main>;
}

createRoot(document.getElementById("root")).render(<App />);
