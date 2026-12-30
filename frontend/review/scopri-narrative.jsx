import { useState } from "react";
import { createRoot } from "react-dom/client";

import "../src/ui/index.css";
import originals from "../src/data/ostermannCulturalDiscover.json";
import drafts from "../src/data/ostermannNarrativeReview.json";
import tranche02 from "../src/data/ostermannNarrativeReviewTranche02.json";
import tranche03 from "../src/data/ostermannNarrativeReviewTranche03.json";
import tranche04 from "../src/data/ostermannNarrativeReviewTranche04.json";
import tranche05 from "../src/data/ostermannNarrativeReviewTranche05.json";
import frequentCandidates from "./ostermannFrequentNarrativeDrafts.json";
import secondFrequentCandidates from "./ostermannFrequentNarrativeDraftsTranche05.json";
import thirdFrequentCandidates from "./ostermannFrequentNarrativeDraftsTranche06.json";
import fourthFrequentCandidates from "./ostermannFrequentNarrativeDraftsTranche07.json";
import fifthFrequentCandidates from "./ostermannFrequentNarrativeDraftsTranche08.json";
import winterCandidates from "./ostermannWinterCandidateDrafts.json";
import weatherContextReview from "../src/data/discover/weatherContextReview.json";
import { getDiscoverSeasonLabel, getDiscoverTypeLabel } from "../src/copy/discoverCopy";
import { getDiscoverRecordSeasons } from "../src/domain/discover/discoverTemporalSelection";
import { buildDiscoverViewModel } from "../src/features/discover/discoverViewModel";
import { PilotDiscoverCard } from "../src/features/discover/PilotDiscoverCard";

const originalsById = new Map(originals.map((record) => [record.id, record]));
const windCandidate = winterCandidates.find((record) => record.id === "ost-0005-lessico-venti");
const candeloraCandidate = winterCandidates.find((record) => record.id === "ost-0056-candelora-inverno");
const eightFrequencyCandidates = [...thirdFrequentCandidates, windCandidate];
const lastFrequencyCandidates = [...fifthFrequentCandidates, candeloraCandidate];
const allReviews = [...frequentCandidates, ...secondFrequentCandidates, ...eightFrequencyCandidates, ...fourthFrequentCandidates,
  ...lastFrequencyCandidates, ...winterCandidates.filter((record) => ![windCandidate.id, candeloraCandidate.id].includes(record.id)),
  ...tranche03, ...tranche02, ...drafts];
const linkedIds = new Set([...drafts, ...tranche02, ...tranche03, ...tranche04, ...tranche05].map((record) => record.id));
const archiveOnlyIds = new Set(weatherContextReview.editorialDecision.recordIds);
const dates = {
  "ost-0025-rane-vacche-pioggia": { it: "Primavera, estate e autunno · Almanacco", fur: "Primevere, istât e sierade · Almanac" },
  "ost-0031-stelle-burrasca": { it: "Estate e autunno · Almanacco", fur: "Istât e sierade · Almanac" },
  "ost-0007-grandine-temporale": { it: "Primavera e estate · Almanacco", fur: "Primevere e istât · Almanac" },
  "ost-0046-erba-da-pioggia": { it: "Tutto l'anno · Almanacco", fur: "Dut l'an · Almanac" },
  "ost-0006-colore-luna-pronostici": { it: "Tutto l'anno · Almanacco", fur: "Dut l'an · Almanac" },
  "ost-0039-segni-grandine": { it: "Primavera e estate · Almanacco", fur: "Primevere e istât · Almanac" },
  "ost-0001-nubi-pioggia": { it: "Tutto l'anno · Almanacco", fur: "Dut l'an · Almanac" },
  "ost-0009-luna-lavori-agricoli": { it: "Tutto l'anno · Almanacco", fur: "Dut l'an · Almanac" },
  "ost-0014-proverbi-lunari-pioggia": { it: "Tutto l'anno · Almanacco", fur: "Dut l'an · Almanac" },
  "ost-0023-gallo-sole-rosso-nebbia": { it: "Tutto l'anno · Almanacco", fur: "Dut l'an · Almanac" },
  "ost-0053-uccelli-marini-pioggia": { it: "Tutto l'anno · Almanacco", fur: "Dut l'an · Almanac" },
  "ost-0057-alcione-igroscopio": { it: "Tutto l'anno · Almanacco", fur: "Dut l'an · Almanac" },
  "ost-0059-pareli-aloni-lunari": { it: "Tutto l'anno · Almanacco", fur: "Dut l'an · Almanac" },
  "ost-0045-arcobaleno-tempo": { it: "Tutto l'anno · Almanacco", fur: "Dut l'an · Almanac" },
  "ost-0043-brina-neve-valanghe": { it: "Inverno · Almanacco", fur: "Invier · Almanac" },
  "ost-0060-ore-del-giorno": { it: "Ipotesi: tutto l'anno · Almanacco", fur: "Ipotesi: dut l'an · Almanac" },
  "ost-0005-lessico-venti": { it: "Tutto l'anno · Almanacco", fur: "Dut l'an · Almanac" },
  "ost-0008-vento-aloni-neve": { it: "Inverno nella vista Scopri · Almanacco", fur: "Invier te viste Scuvierç · Almanac" },
  "ost-0041-neve-abbondanza": { it: "Inverno · Almanacco", fur: "Invier · Almanac" },
  "ost-0020-vento-palme-annata": { it: "Domenica delle Palme · Almanacco", fur: "Domenie des Palmis · Almanac" },
  "ost-0050-san-giorgio-primavera": { it: "23 aprile · Almanacco", fur: "23 di Avrîl · Almanac" },
  "ost-0021-segni-animali-vento": { it: "Ipotesi: tutto l'anno · Almanacco", fur: "Ipotesi: dut l'an · Almanac" },
  "ost-0056-candelora-inverno": { it: "2 febbraio · Almanacco", fur: "2 di Fevrâr · Almanac" },
  "ost-0042-vespe-neve-inverno": { it: "Estate e inverno · Archivio", fur: "Istât e invier · Archivi" },
  "ost-0061-giornate-dei-santi": { it: "Estate e inverno · Archivio", fur: "Istât e invier · Archivi" },
  "ost-0022-bissaboga-trombe-vento": { it: "Estate", fur: "Istât" },
  "ost-0063-erbe-nomi-buona-stagione": { it: "Primavera e estate · Archivio", fur: "Primevere e istât · Archivi" },
  "ost-0026-pioggia-grandine-streghe": { it: "Primavera e estate · Archivio", fur: "Primevere e istât · Archivi" },
  "ost-0048-palle-neve-slitte": { it: "Inverno · Archivio", fur: "Invier · Archivi" },
  "ost-0004-san-giovanni": { it: "23–29 giugno · Riti", fur: "23–29 di Jugn · Rîts" },
  "ost-0013-luna-uccelli-bucato": { it: "Autunno · Archivio", fur: "Sierade · Archivi" },
  "ost-0034-san-giovanni-sant-egidio": { it: "24 giugno e 1 settembre", fur: "24 di Jugn e 1 di Setembar" },
  "ost-0029-natale-pasqua-fieno": { it: "Natale e Pasqua", fur: "Nadâl e Pasche" },
  "ost-0002-luna-lunari": { it: "Tutto l'anno", fur: "Dut l'an" },
  "ost-0011-luna-semine": { it: "Primavera e estate", fur: "Primevere e istât" },
  "ost-0012-luna-maiale": { it: "Autunno, inverno e primavera", fur: "Sierade, invier e primevere" },
  "ost-0019-luna-vendemmia-vino": { it: "Estate e autunno", fur: "Istât e sierade" },
  "ost-0028-santi-vigna-vendemmia": { it: "Estate e autunno", fur: "Istât e sierade" },
  "ost-0044-arcobaleno-san-marco": { it: "Primavera e estate", fur: "Primevere e istât" },
  "ost-0032-santi-estivi-vendemmie": { it: "10 agosto – 9 settembre", fur: "10 di Avost – 9 di Setembar" },
  "ost-0062-nebbia-linguaggio-tempo": { it: "Primavera, autunno e inverno", fur: "Primevere, sierade e invier" },
  "ost-0024-monti-col-cappello": { it: "Primavera, estate e autunno", fur: "Primevere, istât e sierade" },
  "ost-0033-mesais-calende": { it: "26 dicembre – 6 gennaio", fur: "26 di Dicembar – 6 di Zenâr" },
  "ost-0027-marzo-aprile-annata": { it: "1 marzo – 30 aprile", fur: "1 di Març – 30 di Avrîl" },
  "ost-0054-almanacchi-lunari": { it: "14 febbraio", fur: "14 di Fevrâr" },
  "ost-0049-annata-pioggia-gennaio": { it: "1 – 31 gennaio", fur: "1 – 31 di Zenâr" },
  "ost-0030-canicola-stagione": { it: "21 luglio – 31 agosto", fur: "21 di Lui – 31 di Avost" },
  "ost-0035-freddo-santi-temperatura": { it: "24 febbraio", fur: "24 di Fevrâr" },
  "ost-0055-orione-sirio-pleiadi": { it: "1 – 31 gennaio", fur: "1 – 31 di Zenâr" },
  "ost-0010-luna-settembre": { it: "1 – 30 settembre", fur: "1 – 30 di Setembar" },
  "ost-0055-sirio-canicola": { it: "21 luglio", fur: "21 di Lui" },
};

function makeCard(record, language, isDraft) {
  const original = originalsById.get(record.id);
  const source = isDraft ? record : original;
  const type = original?.type || "astronomia";
  return {
    id: `${isDraft ? "draft" : "current"}-${record.id}`,
    title: source.title[language],
    text: isDraft ? source.text[language]
      : original.section === "almanacco" && !archiveOnlyIds.has(original.id)
        ? source.appShort?.[language] || source.text[language]
        : source.text[language],
    type,
    typeLabel: getDiscoverTypeLabel(type, language),
    seasonLabel: getDiscoverSeasonLabel(getDiscoverRecordSeasons(record).includes("all")
      ? "all" : getDiscoverRecordSeasons(record)[0], language),
  };
}

export function Review() {
  const [language, setLanguage] = useState("it");
  const [selectedId, setSelectedId] = useState(frequentCandidates[0].id);
  const [archiveDate, setArchiveDate] = useState("2027-01-01");
  const selected = allReviews.find((record) => record.id === selectedId) || frequentCandidates[0];
  const isFrequentCandidate = [...frequentCandidates, ...secondFrequentCandidates, ...eightFrequencyCandidates, ...fourthFrequentCandidates, ...lastFrequencyCandidates]
    .some((record) => record.id === selected.id);
  const sourcePages = [selected.sourceTextPage, selected.sourceAdditionalTextPage]
    .filter(Boolean).sort((first, second) => first - second).join("–");
  const current = originalsById.get(selected.id);
  const isFur = language === "fur";
  const archive = buildDiscoverViewModel({
    today: archiveDate, language,
    location: { city: "Pordenone", province: "Pordenone", region: "Friuli Venezia Giulia" },
  }).sections.find((section) => section.id === "archive")?.cards[0];

  return <main className="review-shell mf-tab-page--discover">
    <header className="review-header">
      <small>Meteo Friûl · Scopri</small>
      <h1>Le schede che raccontano</h1>
      <p>Confronto fra i testi precedenti e quelli collegati alla vista Scopri nel ramo. La selezione comprende anche la tradizione dell’Almanacco: la simulazione copre entrambi i percorsi. Anteprima locale, non pubblicata.</p>
    </header>
    <div className="review-controls">
      <label htmlFor="review-card">Scheda
        <select id="review-card" value={selected.id} onChange={(event) => setSelectedId(event.target.value)}>
          {allReviews.map((record) => <option key={record.id} value={record.id}>{record.title[language]}</option>)}
        </select>
      </label>
      <button type="button" onClick={() => setLanguage(isFur ? "it" : "fur")}>{isFur ? "Italiano" : "Furlan"}</button>
    </div>
    <p className="review-note">{!linkedIds.has(selected.id)
      ? isFrequentCandidate
        ? "Proposta IT/FUR da rivedere: il testo non è collegato all'app e la finestra attuale resta invariata."
        : "Proposta IT/FUR da rivedere: testo e finestra ipotetica non sono collegati all'app."
      : "Revisione IT/FUR assistita, senza controllo linguistico indipendente."} Finestra di calendario: {dates[selected.id][language]}. {selected.selectionFrequency730 ? `Uscite nella simulazione 2026–27: ${selected.selectionFrequency730} su 730 giorni.` : ""}</p>
    {current ? <section className="review-section mf-discover-view mf-discover-view--editorial">
      <h2>Versione precedente</h2>
      <PilotDiscoverCard card={makeCard(selected, language, false)} sectionId="traditions" sourceLabel="Ostermann 1894" language={language} />
    </section> : null}
    <section className="review-section mf-discover-view mf-discover-view--editorial">
      <h2>{!linkedIds.has(selected.id) ? "Proposta non collegata all'app" : "Nuova scheda nel ramo"}</h2>
      <PilotDiscoverCard card={makeCard(selected, language, true)} sectionId="traditions" sourceLabel="Ostermann 1894" language={language} />
      <p>Fonte nel volume: {selected.sourceAdditionalTextPage ? "pagine" : "pagina"} {sourcePages}.</p>
      {selected.sourceNote ? <p>Passo controllato: {selected.sourceNote}</p> : null}
    </section>
    {!linkedIds.has(selected.id) ? null : <section className="review-section mf-discover-view mf-discover-view--editorial">
      <h2>Archivio Scopri: selezione reale</h2>
      <div className="review-controls"><label htmlFor="review-archive-date">Giorno simulato
        <select id="review-archive-date" value={archiveDate} onChange={(event) => setArchiveDate(event.target.value)}>
          <option value="2027-01-01">1 gennaio 2027</option>
          <option value="2027-12-31">31 dicembre 2027</option>
          <option value="2030-12-31">31 dicembre 2030</option>
        </select>
      </label></div>
      {archive ? <PilotDiscoverCard card={archive} sectionId="archive" sourceLabel={archive.sourceLabel} language={language} /> : null}
      <p>Questa scheda proviene dal selettore dell’Archivio con data e lingua indicate sopra.</p>
    </section>}
  </main>;
}

createRoot(document.getElementById("root")).render(<Review />);
