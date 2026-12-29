/** The agent tools as plain JSON: GET /api/open/rank_comunas?indicator=violent_crime&order=lowest */
import { TOOLS, ToolError } from "@/lib/agent/tools";

export async function GET(req: Request, { params }: { params: Promise<{ tool: string }> }) {
  const { tool } = await params;
  if (!Object.hasOwn(TOOLS, tool)) return Response.json({ error: `Unknown tool. Available: ${Object.keys(TOOLS).join(", ")}` }, { status: 404 });
  const t = TOOLS[tool];
  const args = t.input.safeParse(Object.fromEntries(new URL(req.url).searchParams));
  if (!args.success) return Response.json({ error: "Invalid parameters", issues: args.error.issues.map((i) => ({ parameter: i.path.join("."), message: i.message })) }, { status: 400 });
  try {
    return Response.json(await t.run(args.data), { headers: { "cache-control": "public, max-age=3600, s-maxage=86400" } });
  } catch (e) {
    if (e instanceof ToolError) return Response.json({ error: e.message }, { status: 404 });
    throw e;
  }
}
