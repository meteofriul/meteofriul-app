import wave01 from "../../data/discover/archiveResearchWave01.json";
import wave02 from "../../data/discover/archiveResearchWave02.json";
import revisions from "../../data/discover/archiveEditorialRevisions.json";

const researchCopyById = new Map([...wave01.records, ...wave02.records]
  .map(({ id, draftCopy }) => [id, draftCopy]));
const revisedIds = new Set(revisions.records.map(({ id }) => id));

// Recreate the historical snapshot without changing its digest or the archived
// research drafts. Later editorial copy is checked separately against its manifest.
export function getHistoricalArchivePrefix(archive, count) {
  return archive.slice(0, count).map((record) => {
    const historical = { ...record };
    if (revisedIds.has(record.id)) historical.text = researchCopyById.get(record.sourceId);
    if (record.id !== "institutional-archive-maj-lucinico") return historical;
    delete historical.nthWeekdayDates;
    delete historical.relativeNthWeekdayDates;
    historical.recurrence = "date_range";
    historical.dateRanges = ["04-30..05-07"];
    return historical;
  });
}
