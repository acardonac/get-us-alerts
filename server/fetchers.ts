import Parser from "rss-parser";
import { hashString } from "./cache";
import type { Source } from "@shared/schema";

export interface FetchedItem {
  id: string;
  title: string;
  link: string | null;
  publishedAt: string | null;
  summary: string;
  tags: string[];
  rawHash: string;
}

export interface FetchResult {
  ok: boolean;
  error: string | null;
  items: FetchedItem[];
}

const FETCH_TIMEOUT = 30000;
const rssParser = new Parser();

function truncate(str: string, maxLen: number): string {
  if (!str) return "";
  const cleaned = str.replace(/\s+/g, " ").trim();
  if (cleaned.length <= maxLen) return cleaned;
  return cleaned.substring(0, maxLen - 3) + "...";
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}

async function fetchWithTimeout(url: string, timeoutMs: number = FETCH_TIMEOUT): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "PuertoRicoRiskSignals/1.0",
        "Accept": "*/*",
      },
    });
    return response;
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function fetchRss(source: Source): Promise<FetchResult> {
  try {
    const response = await fetchWithTimeout(source.url);
    if (!response.ok) {
      return { ok: false, error: `HTTP ${response.status}`, items: [] };
    }
    
    const text = await response.text();
    const feed = await rssParser.parseString(text);
    
    const items: FetchedItem[] = (feed.items || []).map((item) => {
      const content = stripHtml(item.contentSnippet || item.content || item.summary || "");
      const rawData = JSON.stringify({
        title: item.title,
        link: item.link,
        pubDate: item.pubDate || item.isoDate,
        content: content.substring(0, 500),
      });
      
      return {
        id: hashString(item.link || item.guid || item.title || Math.random().toString()),
        title: item.title || "Untitled",
        link: item.link || null,
        publishedAt: item.isoDate || item.pubDate || null,
        summary: truncate(content, 500),
        tags: [...source.tags],
        rawHash: hashString(rawData),
      };
    });
    
    return { ok: true, error: null, items };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return { ok: false, error: message, items: [] };
  }
}

export async function fetchJson(source: Source): Promise<FetchResult> {
  try {
    const response = await fetchWithTimeout(source.url);
    if (!response.ok) {
      return { ok: false, error: `HTTP ${response.status}`, items: [] };
    }
    
    const data = await response.json();
    let items: FetchedItem[] = [];
    
    if (data.features && Array.isArray(data.features)) {
      items = data.features.map((feature: any) => {
        const props = feature.properties || {};
        const id = props.id || props["@id"] || feature.id || hashString(JSON.stringify(feature));
        const title = props.headline || props.event || props.title || "Alert";
        const link = props.web || props.uri || props["@id"] || null;
        const publishedAt = props.sent || props.effective || props.onset || null;
        const summary = truncate(stripHtml(props.description || props.summary || ""), 500);
        
        const rawData = JSON.stringify({ id, title, link, summary });
        
        return {
          id: hashString(id),
          title,
          link,
          publishedAt,
          summary,
          tags: [...source.tags, props.event].filter(Boolean),
          rawHash: hashString(rawData),
        };
      });
    } else if (data.NOTAM || data.notam) {
      const notams = data.NOTAM || data.notam;
      if (Array.isArray(notams)) {
        items = notams.map((notam: any) => {
          const id = notam.id || notam.notam_id || hashString(JSON.stringify(notam));
          const title = notam.traditionalMessage || notam.message || notam.text || `NOTAM ${id}`;
          const summary = truncate(stripHtml(notam.traditionalMessage || notam.message || notam.text || ""), 500);
          
          return {
            id: hashString(id),
            title: truncate(title, 150),
            link: null,
            publishedAt: notam.effectiveStart || notam.startDate || null,
            summary,
            tags: [...source.tags],
            rawHash: hashString(JSON.stringify(notam)),
          };
        });
      }
    } else {
      const arrayKey = ["data", "items", "results", "alerts", "entries"].find(
        (key) => Array.isArray(data[key])
      );
      
      if (arrayKey && Array.isArray(data[arrayKey])) {
        items = data[arrayKey].slice(0, 50).map((item: any, idx: number) => {
          const title = item.title || item.headline || item.name || `Item ${idx + 1}`;
          const summary = truncate(stripHtml(item.description || item.summary || item.content || ""), 500);
          const link = item.link || item.url || item.uri || null;
          
          return {
            id: hashString(item.id || JSON.stringify(item)),
            title,
            link,
            publishedAt: item.date || item.published || item.created || null,
            summary,
            tags: [...source.tags],
            rawHash: hashString(JSON.stringify(item)),
          };
        });
      } else {
        const summary = truncate(JSON.stringify(data, null, 2), 500);
        items = [{
          id: hashString(source.id + JSON.stringify(data)),
          title: `${source.label} Data`,
          link: source.url,
          publishedAt: new Date().toISOString(),
          summary,
          tags: [...source.tags],
          rawHash: hashString(JSON.stringify(data)),
        }];
      }
    }
    
    return { ok: true, error: null, items };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return { ok: false, error: message, items: [] };
  }
}

export async function fetchHtmlWatch(source: Source): Promise<FetchResult> {
  try {
    const response = await fetchWithTimeout(source.url);
    if (!response.ok) {
      return { ok: false, error: `HTTP ${response.status}`, items: [] };
    }
    
    const html = await response.text();
    const normalizedHtml = html.replace(/\s+/g, " ").trim();
    const contentHash = hashString(normalizedHtml);
    
    const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
    const title = titleMatch ? stripHtml(titleMatch[1]) : source.label;
    
    const metaDescMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i) ||
                          html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i);
    const summary = metaDescMatch ? truncate(stripHtml(metaDescMatch[1]), 500) : `Page monitored for changes. Last hash: ${contentHash}`;
    
    const item: FetchedItem = {
      id: hashString(source.id),
      title: `${source.label}: ${title}`,
      link: source.url,
      publishedAt: new Date().toISOString(),
      summary,
      tags: [...source.tags],
      rawHash: contentHash,
    };
    
    return { ok: true, error: null, items: [item] };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return { ok: false, error: message, items: [] };
  }
}

export async function fetchSource(source: Source): Promise<FetchResult> {
  switch (source.type) {
    case "rss":
      return fetchRss(source);
    case "json":
      return fetchJson(source);
    case "html-watch":
      return fetchHtmlWatch(source);
    default:
      return { ok: false, error: `Unknown source type: ${source.type}`, items: [] };
  }
}
