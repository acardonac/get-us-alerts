import { z } from "zod";

export const sourceTypeSchema = z.enum(["json", "rss", "html-watch"]);
export type SourceType = z.infer<typeof sourceTypeSchema>;

export const sourceSchema = z.object({
  id: z.string(),
  label: z.string(),
  type: sourceTypeSchema,
  url: z.string().url(),
  pollMinutes: z.number().positive(),
  tags: z.array(z.string()),
});

export type Source = z.infer<typeof sourceSchema>;

export const sourceStatusSchema = z.object({
  id: z.string(),
  label: z.string(),
  type: sourceTypeSchema,
  url: z.string(),
  pollMinutes: z.number(),
  tags: z.array(z.string()),
  lastFetchedAt: z.string().nullable(),
  ok: z.boolean(),
  error: z.string().nullable(),
  changeCount: z.number(),
});

export type SourceStatus = z.infer<typeof sourceStatusSchema>;

export const normalizedItemSchema = z.object({
  id: z.string(),
  sourceId: z.string(),
  title: z.string(),
  link: z.string().nullable(),
  publishedAt: z.string().nullable(),
  summary: z.string(),
  tags: z.array(z.string()),
  rawHash: z.string(),
  sourceLabel: z.string(),
  sourceLastFetchedAt: z.string().nullable(),
  sourceOk: z.boolean(),
  sourceError: z.string().nullable(),
  sourceTags: z.array(z.string()),
});

export type NormalizedItem = z.infer<typeof normalizedItemSchema>;

export const refreshRequestSchema = z.object({
  sourceId: z.string().optional(),
  force: z.boolean().optional(),
});

export type RefreshRequest = z.infer<typeof refreshRequestSchema>;

export const itemsQuerySchema = z.object({
  sourceId: z.string().optional(),
  q: z.string().optional(),
  region: z.string().optional(),
});

export type ItemsQuery = z.infer<typeof itemsQuerySchema>;

export const cachedSourceDataSchema = z.object({
  lastFetchedAt: z.string().nullable(),
  ok: z.boolean(),
  error: z.string().nullable(),
  changeCount: z.number(),
  items: z.array(z.object({
    id: z.string(),
    title: z.string(),
    link: z.string().nullable(),
    publishedAt: z.string().nullable(),
    summary: z.string(),
    tags: z.array(z.string()),
    rawHash: z.string(),
  })),
});

export type CachedSourceData = z.infer<typeof cachedSourceDataSchema>;

export const cacheSchema = z.record(z.string(), cachedSourceDataSchema);

export type Cache = z.infer<typeof cacheSchema>;

export const users = {} as any;
export const insertUserSchema = z.object({ username: z.string(), password: z.string() });
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = { id: string; username: string; password: string };
