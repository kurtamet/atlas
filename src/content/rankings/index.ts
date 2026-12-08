/**
 * Ranking landing pages (/rankings/<slug>): one evergreen question each ("comunas más seguras"),
 * answered with a live data table from src/lib/seo/tables.ts. To add one: a file here + list it below.
 */
import type { Ranking } from "./types";
import vivir from "./vivir";
import seguras from "./seguras";
import transporte from "./transporte";
import verdes from "./verdes";
import baratos from "./baratos";
import riesgo from "./riesgo";

export type { Ranking } from "./types";

export const RANKINGS: Ranking[] = [vivir, seguras, transporte, verdes, baratos, riesgo];

export const rankingBySlug = (slug: string) => RANKINGS.find((r) => r.slug === slug);
