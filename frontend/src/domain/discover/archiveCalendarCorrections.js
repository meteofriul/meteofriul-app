// Teche Friulane dates the Alesso feast to 31 December, with the symbolic
// handover at midnight. Keep its 31 Dec–1 Jan range but give the documented
// opening day precedence over month-long stories in the archive rotation.
export function applyArchiveCalendarCorrections(records) {
  return records.map((record) => record.id === "institutional-archive-coscritti-alesso"
    && record.recurrence === "date_range"
    && record.dateRanges?.length === 1
    && record.dateRanges[0] === "12-31..01-01"
    && record.dateAnchors?.length === 0
    ? { ...record, dateAnchors: ["12-31"] }
    : record);
}
