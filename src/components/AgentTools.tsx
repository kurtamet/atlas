"use client";
import { useEffect, useRef } from "react";
import { useLocale } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { track } from "@/lib/analytics";

/** WebMCP (origin trial in Chrome, December 2026): the page registers tools that the browser's AI agent can call */
interface PageTool {
  name: string;
  title?: string;
  description: string;
  inputSchema: object;
  annotations?: { readOnlyHint?: boolean };
  execute: (args: Record<string, unknown>) => Promise<string>;
}
interface ToolRegistry { registerTool?: (tool: PageTool, options?: { signal?: AbortSignal }) => unknown }

/** document.modelContext is what browsers ship today; the draft spec is moving registration to window.toolManager */
const registry = (): ToolRegistry | undefined =>
  (document as unknown as { modelContext?: ToolRegistry }).modelContext ?? (window as unknown as { toolManager?: ToolRegistry }).toolManager;

/** registers the open-data tools and the map search; does nothing (and downloads nothing) in other browsers */
export default function AgentTools() {
  const router = useRouter();
  const locale = useLocale();
  // the router object may change between renders; the registered tool must not be re-registered for that
  const go = useRef(router.push);
  useEffect(() => { go.current = router.push; }, [router]);

  useEffect(() => {
    const reg = registry();
    if (typeof reg?.registerTool !== "function") return;
    const ctl = new AbortController();
    const add = async (tool: PageTool) => {
      if (ctl.signal.aborted) return;
      try {
        await reg.registerTool!(tool, { signal: ctl.signal });
      } catch (e) {
        console.warn("WebMCP tool not registered", tool.name, e);
      }
    };
    void add({
      name: "search_map",
      title: "Search the map",
      description: "Opens the PROMETEO map of Santiago, Chile on an address, a comuna, an SII rol (1234-56) or a wish such as 'quiet with good transit', and shows its card with reference price, hazards and surroundings to the user.",
      inputSchema: { type: "object", properties: { query: { type: "string", description: "Address with number and comuna, comuna name, SII rol, or what the place should be like" } }, required: ["query"] },
      execute: async ({ query }) => {
        const q = String(query ?? "").trim();
        if (!q) return "Give an address, comuna, rol or description to search for.";
        track("agent_tool", { tool: "search_map" });
        // the map page reads ?q= once, when it opens, so a search from the map itself needs a fresh load
        const onMap = window.location.pathname === "/" || window.location.pathname === "/en";
        const path = `/?q=${encodeURIComponent(q)}`;
        if (onMap) setTimeout(() => window.location.assign(`${locale === "en" ? "/en" : ""}${path}`), 50);
        else go.current(path);
        return `Opening the map for "${q}". The card on the page shows what was found.`;
      },
    });
    fetch("/api/open", { signal: ctl.signal })
      .then((r) => r.json())
      .then(({ tools }: { tools: Array<Pick<PageTool, "name" | "title" | "description" | "inputSchema">> }) => {
        for (const { name, title, description, inputSchema } of tools)
          void add({
            name, title, description, inputSchema,
            annotations: { readOnlyHint: true },
            execute: async (args) => {
              track("agent_tool", { tool: name });
              const q = new URLSearchParams(Object.entries({ language: locale, ...args }).filter(([, v]) => v != null).map(([k, v]) => [k, String(v)]));
              return (await fetch(`/api/open/${name}?${q}`)).text();
            },
          });
      })
      .catch(() => {});
    return () => ctl.abort();
  }, [locale]);

  return null;
}
