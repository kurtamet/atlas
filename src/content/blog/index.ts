/**
 * Blog articles. To add one: create a file like precio-m2-santiago.ts (ES + EN text, mini-markdown with
 * data directives) and list it here; the blog index, sitemap, llms.txt and comuna pages pick it up.
 */
import type { Post } from "./types";
import precio from "./precio-m2-santiago";
import calidad from "./calidad-precio";
import riesgos from "./riesgos";
import entorno from "./entorno";
import checklist from "./checklist";
import seguridad from "./seguridad";
import transporte from "./transporte";
import invertir from "./invertir";
import casaDepto from "./casa-depto";
import avaluo from "./avaluo-precio";
import antiguedad from "./antiguedad";
import linea7 from "./linea-7";
import rol from "./rol";
import estacionamiento from "./estacionamiento";
import oficinas from "./oficinas";
import plusvalia from "./plusvalia";
import calor from "./calor";
import adultosMayores from "./adultos-mayores";
import lujo from "./lujo";
import ruidoNoche from "./ruido-noche";
import fallaSanRamon from "./falla-san-ramon";
import comprarCasa from "./comprar-casa";
import vivirSantiago from "./vivir-santiago-centro";
import vivirNunoa from "./vivir-nunoa";
import emergentes from "./comunas-emergentes";
import condesVitacura from "./las-condes-vitacura";
import enVerde from "./comprar-en-verde";
import vivirProvidencia from "./vivir-providencia";
import vivirLaFlorida from "./vivir-la-florida";
import vivirMaipu from "./vivir-maipu";
import vivirSanMiguel from "./vivir-san-miguel";
import vivirLasCondes from "./vivir-las-condes";
import vivirMacul from "./vivir-macul";
import vivirPenalolen from "./vivir-penalolen";
import vivirIndependencia from "./vivir-independencia";

export type { Post } from "./types";

export const POSTS: Post[] = [precio, calidad, riesgos, entorno, checklist, seguridad, transporte, invertir, casaDepto, avaluo, antiguedad, linea7, rol, estacionamiento, oficinas, plusvalia, calor, adultosMayores, lujo, ruidoNoche, fallaSanRamon, comprarCasa, vivirSantiago, vivirNunoa, emergentes, condesVitacura, enVerde, vivirProvidencia, vivirLaFlorida, vivirMaipu, vivirSanMiguel, vivirLasCondes, vivirMacul, vivirPenalolen, vivirIndependencia].sort((a, b) => b.date.localeCompare(a.date));

export const postBySlug = (slug: string) => POSTS.find((p) => p.slug === slug);
