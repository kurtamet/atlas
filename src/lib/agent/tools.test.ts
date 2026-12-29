import { describe, expect, it, vi } from "vitest";
vi.mock("server-only", () => ({}));
import { TOOLS, ToolError } from "./tools";
import { INDICATORS } from "./indicators";
import { ANSWER_SLUGS, shortAnswer } from "../seo/answers";
import { loadDataset } from "../seo/comunas";
import { POSTS } from "../../content/blog";
import { RANKINGS } from "../../content/rankings";

const run = (name: string, args: Record<string, unknown>) => TOOLS[name].run(TOOLS[name].input.parse(args));

describe("agent tools", () => {
  it("finds a comuna without accents and links its page", async () => {
    const r = await run("get_comuna_profile", { comuna: "nunoa" });
    expect(r.comuna).toBe("Ñuñoa");
    expect(r.url).toMatch(/\/comunas\/nunoa$/);
  });

  it("names the covered comunas when one is unknown", async () => {
    await expect(run("get_comuna_profile", { comuna: "Valparaíso" })).rejects.toThrow(ToolError);
  });

  it("ranks in the asked order and respects the price cap", async () => {
    const r = (await run("rank_comunas", { indicator: "violent_crime", order: "lowest", limit: 5, max_apartment_price: "60" })) as { results: Array<{ value: number; median_apartment_price_uf_m2: number }> };
    const v = r.results.map((x) => x.value);
    expect(v).toHaveLength(5);
    expect(v).toEqual([...v].sort((a, b) => a - b));
    expect(r.results.every((x) => x.median_apartment_price_uf_m2 <= 60)).toBe(true);
  });

  it("has data behind every indicator", async () => {
    for (const indicator of Object.keys(INDICATORS)) {
      const r = (await run("rank_comunas", { indicator, order: "highest", limit: 32 })) as { results: unknown[] };
      expect(r.results.length, indicator).toBeGreaterThan(20);
    }
  });

  it("never exposes the yearly price series (trends plan)", async () => {
    const all = JSON.stringify(await Promise.all([run("get_comuna_profile", { comuna: "Vitacura" }), run("compare_comunas", { comuna_a: "Vitacura", comuna_b: "Las Condes" }), run("rank_comunas", { indicator: "apartment_price", order: "highest", limit: 32 })]));
    expect(all).not.toMatch(/"years"|"20(18|19|2\d)":/);
  });

  it("finds the rol guide", async () => {
    const r = (await run("find_guides", { query: "rol SII" })) as { results: Array<{ url: string }> };
    expect(r.results[0].url).toContain("rol-avaluo-sii");
  });
});

describe("short answers", () => {
  it("resolve every data token in both languages", async () => {
    const ds = await loadDataset();
    const slugs = [...POSTS, ...RANKINGS].map((p) => p.slug);
    for (const s of ANSWER_SLUGS) expect(slugs).toContain(s);
    for (const s of slugs) for (const l of ["es", "en"] as const) expect(shortAnswer(s, ds, l) ?? "").not.toContain("{{");
    for (const s of slugs.filter((x) => x.startsWith("vivir-en-"))) expect(shortAnswer(s, ds, "es"), s).toBeTruthy();
  });
});
