/** Catalogue of the open agent tools with their JSON Schemas; also what the in-browser tools register from */
import { z } from "zod";
import { TOOLS } from "@/lib/agent/tools";
import { SITE_URL } from "@/lib/seo/site";

export const dynamic = "force-static";

export async function GET() {
  return Response.json(
    {
      about: "Read-only open data on the 32 comunas of Greater Santiago, Chile. Free, no key. Cite PROMETEO (prometeo.land) with the url in each result.",
      mcp: `${SITE_URL}/api/mcp`,
      tools: Object.entries(TOOLS).map(([name, t]) => ({ name, title: t.title, description: t.description, url: `${SITE_URL}/api/open/${name}`, inputSchema: z.toJSONSchema(t.input, { io: "input" }) })),
    },
    { headers: { "cache-control": "public, max-age=3600, s-maxage=86400" } },
  );
}
