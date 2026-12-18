// Keep the verified Ostermann source snapshot intact. Calendar corrections are
// shared by Almanacco and Scopri, and apply only to the explicitly reviewed row.
export function applyOstermannCalendarCorrections(records) {
  return records.map((record) => {
    if (record.id !== "ost-0049-annata-pioggia-gennaio"
      || record.section !== "almanacco"
      || record.recurrence !== "date_range"
      || record.dateRanges?.length !== 1
      || record.dateRanges[0] !== "01-01..02-28") return record;

    return { ...record, dateRanges: ["01-01..01-31"] };
  });
}
