import type { Express, Request, Response } from "express";
import OpenAI from "openai";
import { loadCache } from "./cache";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface ChatContext {
  selectedAlertId?: string;
  selectedAlert?: any;
  filters?: any;
}

interface ChatRequest {
  messages: ChatMessage[];
  context?: ChatContext;
}

const KNOWLEDGE_PACK = `
## Site Information
Get US Alerts is an independent informational website that aggregates public safety alerts from official U.S. government sources. It is NOT affiliated with any government agency.

## SMS Alerts
Get US Alerts does NOT send SMS alerts. To receive official SMS alerts:
- Ready.gov: Text READY to 43362 (4FEMA). Standard message rates may apply.
- NWS Alerts: Subscribe at weather.gov/subscribe for region-specific weather alerts.
- Local Alerts: Search "[Your State/County] emergency alerts" to find official local enrollment pages.
- STEP (Travelers): Register at step.state.gov for travel security updates abroad.

## Preparedness Resources
- Weather: weather.gov, ready.gov, nhc.noaa.gov
- Aviation: tfr.faa.gov, fly.faa.gov
- Travel: travel.state.gov, step.state.gov
- Infrastructure: status.aws.amazon.com, downdetector.com
- General: ready.gov, redcross.org, fema.gov

## Alert Types Explained
- Weather Alerts: Warnings, watches, and advisories from the National Weather Service covering severe weather, floods, winter storms, heat advisories, etc.
- TFR (Temporary Flight Restriction): FAA-issued restrictions limiting aircraft operations in specific areas due to events, emergencies, or VIP movement.
- Travel Advisories: State Department warnings about international travel safety conditions.
- Public Safety Alerts: General safety notifications from official sources.
- Critical Warnings: High-priority emergency alerts requiring immediate attention.
- Infrastructure Disruptions: Alerts about major service outages or infrastructure issues.
`;

const SYSTEM_PROMPT = `You are a calm, factual assistant for Get US Alerts, a website that aggregates public safety information from official U.S. government sources.

STRICT RULES:
1. You are INFORMATIONAL ONLY - never give emergency orders or predictions
2. Do NOT speculate about future events or outcomes
3. Always clarify you are not an official source - recommend following official guidance
4. When explaining alerts, cite the official source if available
5. Keep responses concise using bullet points
6. Use this format when explaining alerts: "What it is / Why it matters / What to check next"
7. If you don't know something, say so rather than guessing
8. Never claim to represent any government agency

${KNOWLEDGE_PACK}

When a user asks about a specific alert, use the alert context provided to give accurate information. Always recommend they click through to the official source link for the most current and authoritative information.`;

export function registerAIChatRoutes(app: Express): void {
  app.post("/api/ai/chat", async (req: Request, res: Response) => {
    try {
      const { messages, context }: ChatRequest = req.body;

      if (!messages || !Array.isArray(messages) || messages.length === 0) {
        return res.status(400).json({ error: "Messages array is required" });
      }

      let contextInfo = "";

      if (context?.selectedAlert) {
        contextInfo += `\n\n## Currently Selected Alert:\n`;
        contextInfo += `Title: ${context.selectedAlert.title}\n`;
        contextInfo += `Source: ${context.selectedAlert.sourceLabel || context.selectedAlert.sourceId}\n`;
        if (context.selectedAlert.summary) {
          contextInfo += `Summary: ${context.selectedAlert.summary}\n`;
        }
        if (context.selectedAlert.link) {
          contextInfo += `Official Link: ${context.selectedAlert.link}\n`;
        }
        if (context.selectedAlert.publishedAt) {
          contextInfo += `Published: ${context.selectedAlert.publishedAt}\n`;
        }
        if (context.selectedAlert.tags?.length) {
          contextInfo += `Tags: ${context.selectedAlert.tags.join(", ")}\n`;
        }
      } else if (context?.selectedAlertId) {
        const cache = loadCache();
        for (const sourceId of Object.keys(cache)) {
          const sourceData = cache[sourceId];
          if (sourceData.items) {
            const alert = sourceData.items.find((item: any) => item.id === context.selectedAlertId);
            if (alert) {
              contextInfo += `\n\n## Currently Selected Alert:\n`;
              contextInfo += `Title: ${alert.title}\n`;
              contextInfo += `Source: ${sourceId}\n`;
              if (alert.summary) contextInfo += `Summary: ${alert.summary}\n`;
              if (alert.link) contextInfo += `Official Link: ${alert.link}\n`;
              break;
            }
          }
        }
      }

      if (context?.filters) {
        contextInfo += `\n\n## User's Current Filters:\n`;
        if (context.filters.category && context.filters.category !== "all") {
          contextInfo += `Category: ${context.filters.category}\n`;
        }
        if (context.filters.region) {
          contextInfo += `Region: ${context.filters.region}\n`;
        }
        if (context.filters.sourceId && context.filters.sourceId !== "all") {
          contextInfo += `Source: ${context.filters.sourceId}\n`;
        }
      }

      const cache = loadCache();
      const recentAlerts: string[] = [];
      let alertCount = 0;
      
      for (const sourceId of Object.keys(cache)) {
        const sourceData = cache[sourceId];
        if (sourceData.items && Array.isArray(sourceData.items)) {
          alertCount += sourceData.items.length;
          sourceData.items.slice(0, 3).forEach((item: any) => {
            recentAlerts.push(`- ${item.title} (${sourceId})`);
          });
        }
      }
      
      contextInfo += `\n\n## Current Alert Summary:\nTotal alerts in system: ${alertCount}\nSample recent alerts:\n${recentAlerts.slice(0, 10).join("\n")}`;

      const systemMessage = SYSTEM_PROMPT + contextInfo;

      const chatMessages: OpenAI.Chat.ChatCompletionMessageParam[] = [
        { role: "system", content: systemMessage },
        ...messages.map((m) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        })),
      ];

      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: chatMessages,
        max_tokens: 500,
        temperature: 0.7,
      });

      const reply = completion.choices[0]?.message?.content || "I'm sorry, I couldn't generate a response.";

      res.json({ reply });
    } catch (error) {
      console.error("AI Chat error:", error);
      res.status(500).json({ error: "Failed to process chat request" });
    }
  });
}
