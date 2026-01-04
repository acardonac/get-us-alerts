import type { Express } from "express";
import { createServer, type Server } from "http";
import fs from "fs";
import path from "path";
import type { Source, SourceStatus, NormalizedItem, Cache, CachedSourceData } from "@shared/schema";
import { refreshRequestSchema, itemsQuerySchema } from "@shared/schema";
import { loadCache, saveCache, getSourceCacheData, isDue } from "./cache";
import { fetchSource, type FetchedItem } from "./fetchers";
import { registerAIChatRoutes } from "./aiChat";
import { getRegionById } from "@shared/regions";

let sources: Source[] = [];
let cache: Cache = {};

function loadSources(): Source[] {
  try {
    const sourcesPath = path.join(process.cwd(), "server", "sources.json");
    const data = fs.readFileSync(sourcesPath, "utf-8");
    return JSON.parse(data) as Source[];
  } catch (err) {
    console.error("Error loading sources:", err);
    return [];
  }
}

function getSourcesWithStatus(): SourceStatus[] {
  return sources.map((source) => {
    const data = getSourceCacheData(cache, source.id);
    return {
      ...source,
      lastFetchedAt: data.lastFetchedAt,
      ok: data.ok,
      error: data.error,
      changeCount: data.changeCount,
    };
  });
}

function getAllItems(sourceId?: string, query?: string, regionId?: string): NormalizedItem[] {
  let items: NormalizedItem[] = [];
  
  for (const source of sources) {
    if (sourceId && source.id !== sourceId) continue;
    
    const data = getSourceCacheData(cache, source.id);
    
    for (const item of data.items) {
      const normalizedItem: NormalizedItem = {
        ...item,
        sourceId: source.id,
        sourceLabel: source.label,
        sourceLastFetchedAt: data.lastFetchedAt,
        sourceOk: data.ok,
        sourceError: data.error,
        sourceTags: source.tags,
      };
      items.push(normalizedItem);
    }
  }
  
  if (regionId) {
    const region = getRegionById(regionId);
    if (region) {
      items = items.filter((item) => {
        const searchText = `${item.title} ${item.summary} ${item.tags.join(" ")}`.toLowerCase();
        return region.filterTokens.some((token) => {
          const lowerToken = token.toLowerCase();
          if (lowerToken.length <= 2) {
            const wordBoundaryRegex = new RegExp(`\\b${lowerToken}\\b`, 'i');
            return wordBoundaryRegex.test(searchText);
          }
          return searchText.includes(lowerToken);
        });
      });
    }
  }
  
  if (query) {
    const lowerQuery = query.toLowerCase();
    items = items.filter((item) => {
      return (
        item.title.toLowerCase().includes(lowerQuery) ||
        item.summary.toLowerCase().includes(lowerQuery) ||
        item.tags.some((tag) => tag.toLowerCase().includes(lowerQuery)) ||
        item.sourceLabel.toLowerCase().includes(lowerQuery) ||
        item.sourceTags.some((tag) => tag.toLowerCase().includes(lowerQuery))
      );
    });
  }
  
  items.sort((a, b) => {
    const dateA = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
    const dateB = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
    return dateB - dateA;
  });
  
  return items;
}

async function refreshSource(source: Source): Promise<void> {
  console.log(`Refreshing source: ${source.label}`);
  
  const prevData = getSourceCacheData(cache, source.id);
  const prevItemMap = new Map(prevData.items.map((item) => [item.id, item.rawHash]));
  
  const result = await fetchSource(source);
  
  let changeCount = 0;
  if (result.ok) {
    for (const item of result.items) {
      const prevHash = prevItemMap.get(item.id);
      if (!prevHash || prevHash !== item.rawHash) {
        changeCount++;
      }
      prevItemMap.delete(item.id);
    }
    changeCount += prevItemMap.size;
  }
  
  const newData: CachedSourceData = {
    lastFetchedAt: new Date().toISOString(),
    ok: result.ok,
    error: result.error,
    changeCount: result.ok ? changeCount : prevData.changeCount,
    items: result.ok ? result.items : prevData.items,
  };
  
  cache[source.id] = newData;
  saveCache(cache);
  
  console.log(`Source ${source.label}: ok=${result.ok}, items=${result.items.length}, changes=${changeCount}`);
}

async function refreshAllDue(): Promise<void> {
  for (const source of sources) {
    if (isDue(source, cache)) {
      await refreshSource(source);
    }
  }
}

async function refreshAll(force: boolean = false): Promise<void> {
  for (const source of sources) {
    if (force || isDue(source, cache)) {
      await refreshSource(source);
    }
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  sources = loadSources();
  cache = loadCache();
  
  console.log(`Loaded ${sources.length} sources`);
  
  await refreshAll(true);
  
  setInterval(() => {
    refreshAllDue().catch((err) => {
      console.error("Error in refresh loop:", err);
    });
  }, 60000);
  
  app.get("/api/sources", (_req, res) => {
    const result = getSourcesWithStatus();
    res.json(result);
  });
  
  app.post("/api/refresh", async (req, res) => {
    try {
      const parsed = refreshRequestSchema.safeParse(req.body);
      const { sourceId, force } = parsed.success ? parsed.data : {};
      
      if (sourceId) {
        const source = sources.find((s) => s.id === sourceId);
        if (!source) {
          return res.status(404).json({ error: "Source not found" });
        }
        await refreshSource(source);
      } else {
        await refreshAll(force ?? false);
      }
      
      res.json({ success: true });
    } catch (err) {
      console.error("Error in /api/refresh:", err);
      res.status(500).json({ error: "Failed to refresh" });
    }
  });
  
  app.get("/api/items", (req, res) => {
    const parsed = itemsQuerySchema.safeParse(req.query);
    const { sourceId, q, region } = parsed.success ? parsed.data : {};
    
    const items = getAllItems(sourceId, q, region);
    res.json(items);
  });

  registerAIChatRoutes(app);
  
  return httpServer;
}
