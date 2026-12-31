import { marchEarlyTrialDiscoverRecords } from "./scopriSeasonalScenario";

const MAJ_ID = "institutional-archive-maj-lucinico";

export function getMajWeekendDates(year) {
  const firstMay = new Date(Date.UTC(year, 4, 1, 12));
  const firstSunday = new Date(Date.UTC(year, 4, 1 + (7 - firstMay.getUTCDay()) % 7, 12));
  const previousSaturday = new Date(firstSunday.getTime() - 86400000);
  return [previousSaturday, firstSunday];
}

// Reconstruct the prior editorial window for a side-by-side preview.
export function getMajPreviousWindowRecords(sourceRecords = marchEarlyTrialDiscoverRecords) {
  return sourceRecords.map((record) => record.id === MAJ_ID
    ? (() => {
      const previous = { ...record };
      delete previous.nthWeekdayDates;
      delete previous.relativeNthWeekdayDates;
      return { ...previous, recurrence: "date_range", dateRanges: ["04-30..05-07"] };
    })()
    : record);
}

export function getMajWeekendReviewRecords(_date, sourceRecords = marchEarlyTrialDiscoverRecords) {
  return sourceRecords;
}
