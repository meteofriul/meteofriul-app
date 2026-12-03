import { describe, expect, it, vi } from "vitest";

import { FULL_EVENTS_LIMIT, HOME_EVENTS_LIMIT } from "./eventsApi";
import {
  clearEventsCache,
  createEventsCachePayload,
  EVENTS_CACHE_SCHEMA_VERSION,
  getEventsCachedLimit,
  getEventsCacheKey,
  getEventsLocationKey,
  isUsableEventsCache,
  readEventsCache,
  readEventsCacheEntry,
  writeEventsCache,
} from "./eventsCache";

function createStorage(initial = {}) {
  const items = new Map(Object.entries(initial));

  return {
    getItem: vi.fn((key) => (items.has(key) ? items.get(key) : null)),
    setItem: vi.fn((key, value) => {
      items.set(key, value);
    }),
    removeItem: vi.fn((key) => {
      items.delete(key);
    }),
  };
}

function cacheEntry(data, savedAt = 1000) {
  return JSON.stringify({ savedAt, data });
}

describe("events cache", () => {
  it("never serves a different search radius for the same municipality", () => {
    const narrow = { city: "Udine", eventsRadius: 5 };
    const wide = { ...narrow, eventsRadius: 50 };
    const storage = createStorage();
    writeEventsCache(narrow, [{ id: "near" }], { storage, now: () => 1000 });
    expect(readEventsCache(wide, { storage, now: () => 1000 })).toBeNull();
    writeEventsCache(wide, [{ id: "near" }, { id: "far" }], { storage, now: () => 1000 });
    expect(readEventsCache(narrow, { storage, now: () => 1000 }).events).toEqual([{ id: "near" }]);
    expect(readEventsCache(wide, { storage, now: () => 1000 }).events).toHaveLength(2);
    clearEventsCache(narrow, { storage });
    expect(readEventsCache(wide, { storage, now: () => 1000 }).events).toHaveLength(2);
  });
  it("builds location and cache keys from city or location objects", () => {
    expect(getEventsLocationKey("Pordenone")).toBe("pordenone|city|city");
    expect(getEventsCacheKey({ city: "Cordenons", lat: 45.98361, lon: 12.70038 }, FULL_EVENTS_LIMIT)).toBe(
      "eventsCache:v14:cordenons|45.9836|12.7004:radius-20:100",
    );
  });

  it("marks usable caches with the single source schema", () => {
    const payload = createEventsCachePayload([{ id: "e1" }]);

    expect(payload).toEqual({
      schemaVersion: EVENTS_CACHE_SCHEMA_VERSION,
      contractVersion: null,
      catalogHealth: null,
      events: [{ id: "e1" }],
      total: 1,
    });
    expect(isUsableEventsCache(payload)).toBe(true);
    expect(isUsableEventsCache({ events: [] })).toBe(false);
  });

  it("prefers the full canonical events cache over the home cache", () => {
    const storage = createStorage({
      [getEventsCacheKey("Udine", HOME_EVENTS_LIMIT)]: cacheEntry(createEventsCachePayload([{ id: "home" }])),
      [getEventsCacheKey("Udine", FULL_EVENTS_LIMIT)]: cacheEntry(createEventsCachePayload([{ id: "full" }])),
    });

    expect(readEventsCache("Udine", { storage, now: () => 1000 }).events).toEqual([{ id: "full" }]);
    expect(getEventsCachedLimit("Udine", { storage, now: () => 1000 })).toBe(FULL_EVENTS_LIMIT);
  });

  it("falls back to the home cache when full cache is missing", () => {
    const storage = createStorage({
      [getEventsCacheKey("Udine", HOME_EVENTS_LIMIT)]: cacheEntry(createEventsCachePayload([{ id: "home" }])),
    });

    expect(readEventsCache("Udine", { storage, now: () => 1000 }).events).toEqual([{ id: "home" }]);
    expect(getEventsCachedLimit("Udine", { storage, now: () => 1000 })).toBe(HOME_EVENTS_LIMIT);
  });

  it("keeps only dated, still-valid verified cards within the source age limit", () => {
    const now = Date.parse("2026-12-02T12:00:00Z");
    const events = [
      { id: "retained", source: "TurismoFVG", source_status: "stale",
        source_updated_at: "2026-11-29T12:00:00Z", end_date: "2026-12-10" },
      { id: "source-expired", source: "TurismoFVG", source_status: "stale",
        source_updated_at: "2026-11-29T11:59:59Z", end_date: "2026-12-10" },
      { id: "event-ended", source: "TurismoFVG", source_status: "stale",
        source_updated_at: "2026-12-01T12:00:00Z", end_date: "2026-12-01" },
      { id: "fresh-source-expired", source: "Azalea", source_status: "fresh",
        source_updated_at: "2026-11-30T11:59:59Z", end_date: "2026-12-10" },
    ];
    const storage = createStorage({
      [getEventsCacheKey("Udine", FULL_EVENTS_LIMIT)]: cacheEntry(
        createEventsCachePayload(events), now - 1000),
    });
    expect(readEventsCacheEntry("Udine", FULL_EVENTS_LIMIT, { storage, now: () => now })
      .data.events.map((event) => event.id)).toEqual(["retained"]);
    expect(readEventsCacheEntry("Udine", FULL_EVENTS_LIMIT, { storage, now: () => now + 1000 }))
      .toBeNull();
  });

  it("promotes a safely identified FVG cache from the pre-national key and preserves savedAt", () => {
    const location = {
      city: "Pordenone",
      countryCode: "IT",
      region: "Friuli Venezia Giulia",
      province: "PN",
      lat: 45.9567,
      lon: 12.6605,
    };
    const legacyLocation = {
      city: location.city,
      lat: location.lat,
      lon: location.lon,
    };
    const legacyKey = getEventsCacheKey(legacyLocation, FULL_EVENTS_LIMIT);
    const currentKey = getEventsCacheKey(location, FULL_EVENTS_LIMIT);
    const data = createEventsCachePayload([{ id: "legacy-fvg" }]);
    const storage = createStorage({ [legacyKey]: cacheEntry(data, 1000) });

    expect(currentKey).not.toBe(legacyKey);
    expect(readEventsCacheEntry(location, FULL_EVENTS_LIMIT, {
      storage,
      now: () => 1500,
    })).toEqual({
      age: 500,
      data,
      limit: FULL_EVENTS_LIMIT,
      savedAt: 1000,
    });
    expect(storage.setItem).toHaveBeenCalledWith(currentKey, cacheEntry(data, 1000));
    expect(storage.removeItem).toHaveBeenCalledWith(legacyKey);
  });

  it("does not fall back to an ambiguous pre-national key for a national non-FVG location", () => {
    const location = {
      city: "Roma",
      countryCode: "IT",
      region: "Lazio",
      regionCode: "IT-62",
      lat: 41.9028,
      lon: 12.4964,
    };
    const legacyKey = getEventsCacheKey({
      city: location.city,
      lat: location.lat,
      lon: location.lon,
    }, FULL_EVENTS_LIMIT);
    const storage = createStorage({
      [legacyKey]: cacheEntry(createEventsCachePayload([{ id: "wrong-region" }])),
    });

    expect(readEventsCache(location, { storage, now: () => 1000 })).toBeNull();
    expect(storage.setItem).not.toHaveBeenCalled();
    expect(storage.removeItem).not.toHaveBeenCalled();
  });

  it("promotes home reads to full cache entries but can fall back to legacy home entries", () => {
    const fullStorage = createStorage({
      [getEventsCacheKey("Udine", FULL_EVENTS_LIMIT)]: cacheEntry(createEventsCachePayload([{ id: "full" }])),
    });
    const homeStorage = createStorage({
      [getEventsCacheKey("Udine", HOME_EVENTS_LIMIT)]: cacheEntry(createEventsCachePayload([{ id: "home" }])),
    });

    expect(readEventsCacheEntry("Udine", HOME_EVENTS_LIMIT, { storage: fullStorage, now: () => 1000 })).toMatchObject({
      data: createEventsCachePayload([{ id: "full" }]),
      limit: FULL_EVENTS_LIMIT,
    });
    expect(readEventsCacheEntry("Udine", HOME_EVENTS_LIMIT, { storage: homeStorage, now: () => 1000 })).toMatchObject({
      data: createEventsCachePayload([{ id: "home" }]),
      limit: HOME_EVENTS_LIMIT,
    });
  });

  it("writes schema-marked events cache payloads", () => {
    const storage = createStorage();

    expect(writeEventsCache("Udine", [{ id: "e1" }], {
      contractVersion: "canonical-events-v2",
      storage,
      now: () => 2000,
    })).toBe(true);
    expect(storage.setItem).toHaveBeenCalledWith(
      getEventsCacheKey("Udine", FULL_EVENTS_LIMIT),
      cacheEntry(createEventsCachePayload([{ id: "e1" }], "canonical-events-v2"), 2000),
    );
  });

  it("clears full and home event caches for the selected location", () => {
    const storage = createStorage({
      [getEventsCacheKey("Udine", FULL_EVENTS_LIMIT)]: cacheEntry(createEventsCachePayload([{ id: "full" }])),
      [getEventsCacheKey("Udine", HOME_EVENTS_LIMIT)]: cacheEntry(createEventsCachePayload([{ id: "home" }])),
    });

    expect(clearEventsCache("Udine", { storage })).toBe(true);
    expect(storage.removeItem).toHaveBeenCalledWith(getEventsCacheKey("Udine", FULL_EVENTS_LIMIT));
    expect(storage.removeItem).toHaveBeenCalledWith(getEventsCacheKey("Udine", HOME_EVENTS_LIMIT));
  });
});
