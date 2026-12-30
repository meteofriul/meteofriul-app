// Compare the old research snapshot with the current catalog while accounting
// only for the later, explicitly reviewed Maj calendar correction.
export function getHistoricalArchivePrefix(archive, count) {
  return archive.slice(0, count).map((record) => {
    if (record.id !== "institutional-archive-maj-lucinico") return record;
    const historical = { ...record };
    delete historical.nthWeekdayDates;
    delete historical.relativeNthWeekdayDates;
    historical.recurrence = "date_range";
    historical.dateRanges = ["04-30..05-07"];
    return historical;
  });
}
