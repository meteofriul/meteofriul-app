import { marchEarlyTrialDiscoverRecords } from "./scopriSeasonalScenario";

const MAJ_ID = "institutional-archive-maj-lucinico";

function dateKey(date) {
  return `${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`;
}

export function getMajWeekendDates(year) {
  const firstMay = new Date(Date.UTC(year, 4, 1, 12));
  const firstSunday = new Date(Date.UTC(year, 4, 1 + (7 - firstMay.getUTCDay()) % 7, 12));
  const previousSaturday = new Date(firstSunday.getTime() - 86400000);
  return [previousSaturday, firstSunday];
}

// Review-only representation of a moving Saturday–Sunday interval. The runtime
// catalog does not yet support this relative pair as one static record.
export function getMajWeekendReviewRecords(date, sourceRecords = marchEarlyTrialDiscoverRecords) {
  const [previousSaturday] = getMajWeekendDates(date.getUTCFullYear());
  return sourceRecords.map((record) => record.id === MAJ_ID
    ? {
      ...record,
      dateAnchors: [dateKey(previousSaturday)],
      dateRanges: [],
      nthWeekdayDates: [{ month: 5, weekday: 0, ordinal: 1 }],
    }
    : record);
}
