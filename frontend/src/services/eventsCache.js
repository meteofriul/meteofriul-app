import {
  getLegacyLocationCacheKey,
  getLocationCacheKey,
} from "../domain/geo/locationCacheKey";
import { isFvgLocation } from "../domain/scope/productScope";
import { isLocalWeatherPilot } from "./localWeatherPilot";
import { FULL_EVENTS_LIMIT, getEventsRequestLimit, HOME_EVENTS_LIMIT } from "./eventsApi";
import { readJsonCacheEntry, removeJsonCache, writeJsonCache } from "./jsonCache";
import { DEFAULT_EVENTS_RADIUS_KM, normalizeEventsRadius } from "../app/eventsRadiusPreference";

export const EVENTS_CACHE_PREFIX = "eventsCache:v14";
export const EVENTS_CACHE_SCHEMA_VERSION = "canonical-events-v3-health";
export const EVENTS_DEVICE_CACHE_MAX_AGE_MS = 72 * 60 * 60 * 1000;
const FRESH_SOURCE_MAX_AGE_MS = 48 * 60 * 60 * 1000;

function currentCivilDate(timestamp) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Rome", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date(timestamp));
  const value = Object.fromEntries(parts.map(({ type, value: part }) => [type, part]));
  return `${value.year}-${value.month}-${value.day}`;
}

function visibleCachedEvent(event, entry, timestamp, today) {
  if (!event || typeof event !== "object") return false;
  const end = event.end_date || event.start_date;
  if (typeof end === "string" && /^\d{4}-\d{2}-\d{2}$/.test(end) && end < today) return false;
  if (Array.isArray(event.occurrences) && event.occurrences.length
    && !event.occurrences.some((date) => typeof date === "string" && date >= today)) return false;
  const updatedAt = event.source_updated_at
    || entry.data?.catalogHealth?.sourceUpdatedAt?.[event.source];
  const updated = typeof updatedAt === "string" ? Date.parse(updatedAt) : NaN;
  if (!Number.isFinite(updated)) {
    return timestamp - entry.savedAt <= FRESH_SOURCE_MAX_AGE_MS;
  }
  const age = timestamp - updated;
  const limit = event.source_status === "stale"
    ? EVENTS_DEVICE_CACHE_MAX_AGE_MS : FRESH_SOURCE_MAX_AGE_MS;
  return age >= 0 && age <= limit;
}

function filterEventsCacheEntry(entry, now) {
  if (!entry || !isUsableEventsCache(entry.data)) return null;
  const timestamp = typeof now === "function" ? now() : Date.now();
  const today = currentCivilDate(timestamp);
  const events = entry.data.events.filter((event) => visibleCachedEvent(event, entry, timestamp, today));
  if (entry.data.events.length && !events.length) return null;
  return events.length === entry.data.events.length ? entry : {
    ...entry, data: { ...entry.data, events, total: events.length },
  };
}

export function getEventsLocationKey(locationOrCity) {
  if (locationOrCity && typeof locationOrCity === "object") {
    return getLocationCacheKey(locationOrCity);
  }

  return getLocationCacheKey({ city: locationOrCity });
}

export function getEventsCacheKey(locationOrCity, limit) {
  return `${EVENTS_CACHE_PREFIX}${isLocalWeatherPilot() ? ":pilot-programmes-v2" : ""}:${getEventsLocationKey(locationOrCity)}:radius-${normalizeEventsRadius(locationOrCity?.eventsRadius) ?? DEFAULT_EVENTS_RADIUS_KM}:${limit}`;
}

function getLegacyEventsCacheKey(locationOrCity, limit) {
  if (
    !locationOrCity
    || typeof locationOrCity !== "object"
    || !isFvgLocation(locationOrCity)
  ) return "";

  const currentLocationKey = getEventsLocationKey(locationOrCity);
  const legacyLocationKey = getLegacyLocationCacheKey(locationOrCity);
  if (!legacyLocationKey || legacyLocationKey === currentLocationKey) return "";
  return `${EVENTS_CACHE_PREFIX}${isLocalWeatherPilot() ? ":pilot-programmes-v2" : ""}:${legacyLocationKey}:radius-${normalizeEventsRadius(locationOrCity?.eventsRadius) ?? DEFAULT_EVENTS_RADIUS_KM}:${limit}`;
}

export function isUsableEventsCache(value) {
  return value?.schemaVersion === EVENTS_CACHE_SCHEMA_VERSION && Array.isArray(value.events);
}

export function createEventsCachePayload(events, contractVersion = null, catalogHealth = null) {
  const normalizedEvents = Array.isArray(events) ? events : [];

  return {
    schemaVersion: EVENTS_CACHE_SCHEMA_VERSION,
    contractVersion: String(contractVersion || "").trim() || null,
    catalogHealth,
    events: normalizedEvents,
    total: normalizedEvents.length,
  };
}

function readEventsCacheEntryAtLimit(locationOrCity, limit, { storage, now } = {}) {
  const options = { removeExpired: true, storage, now };
  const currentKey = getEventsCacheKey(locationOrCity, limit);
  const current = readJsonCacheEntry(
    currentKey,
    EVENTS_DEVICE_CACHE_MAX_AGE_MS,
    options,
  );
  if (current && isUsableEventsCache(current.data)) return filterEventsCacheEntry(current, now);

  const legacyKey = getLegacyEventsCacheKey(locationOrCity, limit);
  if (!legacyKey) return null;
  const legacy = readJsonCacheEntry(
    legacyKey,
    EVENTS_DEVICE_CACHE_MAX_AGE_MS,
    options,
  );
  if (!legacy || !isUsableEventsCache(legacy.data)) return null;

  const promoted = writeJsonCache(currentKey, legacy.data, {
    storage,
    now: () => legacy.savedAt,
  });
  if (promoted) removeJsonCache(legacyKey, { storage });
  return filterEventsCacheEntry(legacy, now);
}

export function readEventsCache(locationOrCity, { storage, now } = {}) {
  const fullCached = readEventsCacheEntryAtLimit(
    locationOrCity,
    FULL_EVENTS_LIMIT,
    { storage, now },
  )?.data;

  if (isUsableEventsCache(fullCached)) return fullCached;

  const homeCached = readEventsCacheEntryAtLimit(
    locationOrCity,
    HOME_EVENTS_LIMIT,
    { storage, now },
  )?.data;

  return isUsableEventsCache(homeCached) ? homeCached : null;
}

export function getEventsCachedLimit(locationOrCity, { storage, now } = {}) {
  const fullCached = readEventsCacheEntryAtLimit(
    locationOrCity,
    FULL_EVENTS_LIMIT,
    { storage, now },
  )?.data;

  if (isUsableEventsCache(fullCached) && fullCached.events.length) return FULL_EVENTS_LIMIT;

  const homeCached = readEventsCacheEntryAtLimit(
    locationOrCity,
    HOME_EVENTS_LIMIT,
    { storage, now },
  )?.data;

  return isUsableEventsCache(homeCached) && homeCached.events.length ? HOME_EVENTS_LIMIT : 0;
}

export function readEventsCacheEntry(locationOrCity, limit, { storage, now } = {}) {
  const requestLimit = getEventsRequestLimit(limit);
  const fullEntry = readEventsCacheEntryAtLimit(
    locationOrCity,
    requestLimit,
    { storage, now },
  );

  if (fullEntry && isUsableEventsCache(fullEntry.data)) {
    return {
      ...fullEntry,
      limit: requestLimit,
    };
  }

  if (requestLimit !== FULL_EVENTS_LIMIT) return null;

  const homeEntry = readEventsCacheEntryAtLimit(
    locationOrCity,
    HOME_EVENTS_LIMIT,
    { storage, now },
  );

  return homeEntry && isUsableEventsCache(homeEntry.data)
    ? {
        ...homeEntry,
        limit: HOME_EVENTS_LIMIT,
      }
    : null;
}

export function writeEventsCache(
  locationOrCity,
  events,
  { contractVersion = null, catalogHealth = null, limit = FULL_EVENTS_LIMIT, storage, now } = {},
) {
  const written = writeJsonCache(
    getEventsCacheKey(locationOrCity, limit),
    createEventsCachePayload(events, contractVersion, catalogHealth),
    { storage, now },
  );
  const legacyKey = getLegacyEventsCacheKey(locationOrCity, limit);
  if (written && legacyKey) removeJsonCache(legacyKey, { storage });
  return written;
}

export function clearEventsCache(locationOrCity, { storage } = {}) {
  const removedFull = removeJsonCache(getEventsCacheKey(locationOrCity, FULL_EVENTS_LIMIT), { storage });
  const removedHome = removeJsonCache(getEventsCacheKey(locationOrCity, HOME_EVENTS_LIMIT), { storage });
  const legacyFullKey = getLegacyEventsCacheKey(locationOrCity, FULL_EVENTS_LIMIT);
  const legacyHomeKey = getLegacyEventsCacheKey(locationOrCity, HOME_EVENTS_LIMIT);
  const removedLegacyFull = legacyFullKey
    ? removeJsonCache(legacyFullKey, { storage })
    : false;
  const removedLegacyHome = legacyHomeKey
    ? removeJsonCache(legacyHomeKey, { storage })
    : false;

  return removedFull || removedHome || removedLegacyFull || removedLegacyHome;
}
