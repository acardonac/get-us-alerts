import { createHash } from "crypto";
import type { Cache, CachedSourceData, Source } from "@shared/schema";
import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const CACHE_FILE = path.join(DATA_DIR, "cache.json");

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function loadCache(): Cache {
  ensureDataDir();
  try {
    if (fs.existsSync(CACHE_FILE)) {
      const data = fs.readFileSync(CACHE_FILE, "utf-8");
      return JSON.parse(data) as Cache;
    }
  } catch (err) {
    console.error("Error loading cache:", err);
  }
  return {};
}

export function saveCache(cache: Cache): void {
  ensureDataDir();
  try {
    fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2), "utf-8");
  } catch (err) {
    console.error("Error saving cache:", err);
  }
}

export function getSourceCacheData(cache: Cache, sourceId: string): CachedSourceData {
  return cache[sourceId] || {
    lastFetchedAt: null,
    ok: true,
    error: null,
    changeCount: 0,
    items: [],
  };
}

export function hashString(str: string): string {
  return createHash("sha256").update(str).digest("hex").substring(0, 16);
}

export function isDue(source: Source, cache: Cache): boolean {
  const data = getSourceCacheData(cache, source.id);
  if (!data.lastFetchedAt) return true;
  
  const lastFetch = new Date(data.lastFetchedAt).getTime();
  const now = Date.now();
  const intervalMs = source.pollMinutes * 60 * 1000;
  
  return now - lastFetch >= intervalMs;
}
