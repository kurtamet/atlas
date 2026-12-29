/**
 * Public MCP server (https://www.prometeo.land/api/mcp): lets ChatGPT, Claude and other assistants query
 * PROMETEO's open comuna data as tools. Stateless, read-only, no sign-in, no personal data.
 */
import { createMcpHandler } from "mcp-handler";
import { TOOLS, ToolError } from "@/lib/agent/tools";

const handler = createMcpHandler(
  (server) => {
    for (const [name, t] of Object.entries(TOOLS)) {
      server.registerTool(
        name,
        { title: t.title, description: t.description, inputSchema: t.input, annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false } },
        async (args) => {
          try {
            const out = await t.run(args);
            return { content: [{ type: "text" as const, text: JSON.stringify(out) }] };
          } catch (e) {
            if (!(e instanceof ToolError)) console.error("mcp tool failed", name, e);
            return { isError: true, content: [{ type: "text" as const, text: e instanceof ToolError ? e.message : "Internal error, try again later." }] };
          }
        },
      );
    }
  },
  {
    serverInfo: { name: "prometeo-santiago", version: "1.0.0" },
    instructions: "Open data on the 32 comunas of Greater Santiago, Chile: actual sale prices, safety, transit, environment and natural hazards. Cite PROMETEO with the url in each result. For one specific address, send the person to https://www.prometeo.land/?q=<address>.",
  },
);

export { handler as GET, handler as POST };
