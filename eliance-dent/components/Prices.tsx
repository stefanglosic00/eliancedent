"use client";

import { useMemo, useState } from "react";

const data = {
  "Consultații": [
    { name: "Consultație", price: "150 RON" },
    { name: "Plan de tratament", price: "inclus" },
  ],
  "Profilaxie": [
    { name: "Detartraj", price: "150 RON" },
    { name: "Air-flow", price: "100 RON" },
    { name: "Pachet igienizare", price: "250 RON" },
  ],
  "Estetică": [
    { name: "Albire", price: "500 RON" },
    { name: "Fațetă (după caz)", price: "de la 800 RON" },
  ],
  "Endodonție": [
    { name: "Tratament de canal", price: "de la 400 RON" },
    { name: "Retratament", price: "de la 500 RON" },
  ],
  "Ortodonție": [
    { name: "Consultație orto", price: "150 RON" },
    { name: "Aparat fix", price: "de la 3000 RON" },
    { name: "Alignere", price: "de la 5000 RON" },
  ],
  "Implantologie": [
    { name: "Consultație implant", price: "150 RON" },
    { name: "Implant", price: "de la 2500 RON" },
    { name: "Coroană pe implant", price: "de la 1200 RON" },
  ],
};

const tabs = Object.keys(data) as Array<keyof typeof data>;

export default function Prices() {
  const [active, setActive] = useState<(typeof tabs)[number]>(tabs[0]);

  const rows = useMemo(() => data[active], [active]);

  return (
    <div>
      <p className="text-[11px] uppercase tracking-wide2 text-black/55">PREȚURI</p>
      <div className="mt-3 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <h2 className="font-display text-3xl tracking-tighter2 md:text-4xl">
          Listă clară, ușor de parcurs.
        </h2>
        <p className="max-w-xl text-sm text-black/60">
          Prețurile pot varia în funcție de caz. Confirmarea finală se face după consultație.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActive(t)}
            className={[
              "rounded-full px-4 py-2 text-sm transition",
              active === t
                ? "bg-ink text-white"
                : "border border-line bg-white text-black/75 hover:text-black hover:border-black/30",
            ].join(" ")}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-8 border-t border-line">
        <div className="grid grid-cols-12 border-b border-line py-4 text-[11px] uppercase tracking-wide2 text-black/55">
          <div className="col-span-8">SERVICIU</div>
          <div className="col-span-4 text-right">PREȚ</div>
        </div>

        <div className="divide-y divide-line">
          {rows.map((r) => (
            <div key={r.name} className="grid grid-cols-12 py-5">
              <div className="col-span-8 text-sm text-black/85">{r.name}</div>
              <div className="col-span-4 text-right text-sm text-black/70">
                {r.price}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <a
          href="#programare"
          className="inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-[11px] uppercase tracking-wide2 text-white hover:opacity-90 transition"
        >
          Cere estimare după consult
        </a>
        <a
          href="#"
          className="inline-flex items-center justify-center rounded-full border border-black/15 bg-white px-6 py-3 text-[11px] uppercase tracking-wide2 text-black/80 hover:border-black/30 hover:text-black transition"
        >
          Descarcă lista PDF (opțional)
        </a>
      </div>
    </div>
  );
}