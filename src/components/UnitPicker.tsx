"use client";
import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import Modal from "./commerce/Modal";
import { KINDS, ACCESSORY, mixOf, unitLabel, type Unit, type UnitKind } from "@/lib/object/units";

interface Props {
  units: Unit[];
  value: Unit | null;
  onPick: (u: Unit | null) => void;
  onClose: () => void;
  /** "rols": the free list of rol numbers opened from the card; "report": which unit the report is about */
  mode: "rols" | "report";
}

/** the units (apartment, office, shop, parking…) of a building with their SII rol */
export default function UnitPicker(p: Props) {
  const t = useTranslations("object.unit");
  return <Modal onClose={p.onClose} label={t(p.mode === "rols" ? "rolsTitle" : "pickTitle")} wide><UnitList {...p} /></Modal>;
}

/** the picker itself, also shown inside the purchase dialog */
export function UnitList({ units, value, onPick, onClose, mode }: Props) {
  const t = useTranslations("object.unit");
  const locale = useLocale();
  const rols = mode === "rols";
  const mix = useMemo(() => mixOf(units), [units]);
  const kinds = KINDS.filter((k) => mix[k]);
  const firstMain = kinds.find((k) => !ACCESSORY.has(k)) ?? kinds[0];
  const [kind, setKind] = useState<UnitKind | "all">(value?.kind ?? firstMain ?? "all");
  const [q, setQ] = useState("");
  const needle = q.trim().toUpperCase();
  const shown = units.filter((u) => (kind === "all" || u.kind === kind) && (!needle || u.dir.toUpperCase().includes(needle) || u.rol.startsWith(needle)));
  const pick = (u: Unit | null) => { onPick(u); onClose(); };

  return (
      <div className="pm-units">
        <h2>{t(rols ? "rolsTitle" : "pickTitle")}</h2>
        <p className="pm-lead">{t(rols ? "rolsLead" : "pickLead")}</p>
        <div className="pm-unit-tabs" role="tablist">
          {kinds.map((k) => (
            <button key={k} type="button" role="tab" aria-selected={kind === k} className={kind === k ? "on" : ""} onClick={() => setKind(k)}>
              {t(`kinds_${k}`, { n: mix[k] ?? 0 })}
            </button>
          ))}
        </div>
        <input className="pm-unit-search" type="search" placeholder={t("search")} aria-label={t("search")} value={q} onChange={(e) => setQ(e.target.value)} />
        {!rols && (
          <button type="button" className={`pm-unit-row pm-unit-all${value === null ? " on" : ""}`} onClick={() => pick(null)}>
            <b>{t("wholeBuilding")}</b><small>{t("wholeBuildingNote")}</small>
          </button>
        )}
        <div className="pm-unit-list">
          {shown.slice(0, 400).map((u) => (
            <button key={u.rol} type="button" className={`pm-unit-row${value?.rol === u.rol ? " on" : ""}`} onClick={() => pick(u)}>
              <span>
                <b>{unitLabel(u.dir)}</b>
                <small>
                  {/* the full address: a footprint can hold rols of several street numbers */}
                  {[unitLabel(u.dir) !== u.dir ? u.dir : null, t(`kind_${u.kind}`), u.m2 ? `${u.m2} m²` : null, u.yr ? String(u.yr) : null, rols && u.av ? t("avaluo", { uf: u.av.toLocaleString(locale) }) : null].filter(Boolean).join(" · ")}
                </small>
              </span>
              <span className="pm-unit-rol">{t("rol", { rol: u.rol })}</span>
            </button>
          ))}
          {shown.length > 400 && <p className="pm-fine">{t("refine", { n: shown.length - 400 })}</p>}
          {!shown.length && <p className="pm-fine">{t("none")}</p>}
        </div>
      </div>
  );
}
