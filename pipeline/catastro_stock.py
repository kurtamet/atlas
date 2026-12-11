"""
Housing stock by comuna from the SII catastro already loaded in Supabase (table catastro_mz):
median avalúo fiscal per built m² and age of the stock, for apartments and houses.

    python pipeline/catastro_stock.py --out public/data/catastro-stock.json

Needs NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY in the environment (read only).
Comuna aggregates only. Apartments are H rols whose SII address has a unit (DP/DEPTO/DPTO/DEP),
as in catastro_types.py; the rest of H are houses. Avalúo per m² uses rols with >= 15 m² built;
age uses rols with a known year. A comuna/type needs >= 200 rols to be published.
Hd.park = parking rols (destino Z) per 100 apartment rols.
"""
import argparse
import json
import os
import re
import statistics as st
import time
import urllib.request
from collections import defaultdict

UNIT = re.compile(r"\b(DP|DEPTO|DPTO|DEP)\b")
MIN_ROLS = 200


def fetch():
    url, key = os.environ["NEXT_PUBLIC_SUPABASE_URL"], os.environ["SUPABASE_SECRET_KEY"]
    hdr = {"apikey": key, "Authorization": "Bearer " + key}
    rows, sii, mz = [], -1, -1
    while True:  # keyset paging on the primary key (sii, mz); offset paging times out
        q = f"select=sii,cut,mz,dir,ds,m2,yr,av,semester&or=(sii.gt.{sii},and(sii.eq.{sii},mz.gt.{mz}))&order=sii,mz&limit=500"
        for t in range(5):
            try:
                page = json.load(urllib.request.urlopen(urllib.request.Request(f"{url}/rest/v1/catastro_mz?{q}", headers=hdr), timeout=120))
                break
            except Exception as e:  # noqa: BLE001
                print("retry", e)
                time.sleep(3 * (t + 1))
        else:
            raise SystemExit("Supabase read failed")
        if not page:
            return rows
        rows += page
        sii, mz = page[-1]["sii"], page[-1]["mz"]


def summary(av, yr):
    out = {}
    if len(av) >= MIN_ROLS:
        out.update(av=round(st.median(av), 1), n=len(av))
    if len(yr) >= MIN_ROLS:
        out.update(
            yr=int(st.median(yr)),
            new=round(100 * sum(y >= 2015 for y in yr) / len(yr), 1),
            old=round(100 * sum(y < 1980 for y in yr) / len(yr), 1),
            units=len(yr),
        )
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", required=True)
    a = ap.parse_args()
    rows = fetch()
    acc = defaultdict(lambda: {"Hd": ([], []), "Hc": ([], [])})
    parking = defaultdict(int)
    for r in rows:
        for d, ds, m2, yr, av in zip(r["dir"], r["ds"], r["m2"], r["yr"], r["av"]):
            if ds == "Z":
                parking[str(r["cut"])] += 1
                parking["rm"] += 1
            if ds != "H":
                continue
            t = "Hd" if UNIT.search(d or "") else "Hc"
            for key in (str(r["cut"]), "rm"):
                avs, yrs = acc[key][t]
                if m2 and m2 >= 15 and av and av > 0:
                    avs.append(av / m2)
                if yr and 1850 < yr <= 2026:
                    yrs.append(yr)
    def stats(key):
        out = {t: summary(*v) for t, v in acc[key].items()}
        apts = len(acc[key]["Hd"][1])
        if apts >= MIN_ROLS:
            out["Hd"]["park"] = round(100 * parking[key] / apts)
        return out

    comunas = {cut: stats(cut) for cut in acc if cut != "rm"}
    out = {
        "source": "SII Detalle Catastral (Supabase catastro_mz)",
        "semester": rows[0].get("semester") if rows else None,
        "method": __doc__.strip().split("\n\n")[-1],
        "rm": stats("rm"),
        "comunas": dict(sorted(comunas.items())),
    }
    with open(a.out, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    print(len(rows), "manzanas,", len(comunas), "comunas ->", a.out)


if __name__ == "__main__":
    main()
