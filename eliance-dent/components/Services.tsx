"use client";

import { useMemo, useState } from "react";
import Image from "next/image";

const services = [
  {
    title: "Consultație & plan",
    desc: "Evaluare completă, prioritizare și pași clari.",
    bullets: ["evaluare completă", "recomandări clare", "prioritizare pe buget"],
    image: "/images/eliance/NED2990-2048x1363.jpg",
    alt: "Cabinet modern cu mobilier negru mat și echipament alb",
  },
  {
    title: "Igienizare / Profilaxie",
    desc: "Curățare profesională pentru prevenție reală.",
    bullets: ["detartraj", "air-flow", "fluorizare (opțional)"],
    image: "/images/eliance/IMG_7540-1229x1536.jpeg",
    alt: "Echipament stomatologic modern în cabinet",
  },
  {
    title: "Estetică dentară",
    desc: "Rezultate naturale, fără exces.",
    bullets: ["albire", "fațete (după caz)", "restaurări fine"],
    image: "/images/eliance/NED4413-Enhanced-NR-1536x1022.jpg",
    alt: "Act medical în desfășurare, echipă și pacient",
  },
  {
    title: "Endodonție",
    desc: "Tratamente de canal cu control și precizie.",
    bullets: ["tratamente de canal", "control", "reconstrucție"],
    image: "/images/eliance/NED2983-1-2048x1363.jpg",
    alt: "Cabinet stomatologic cu fotoliu și echipament modern",
  },
  {
    title: "Ortodonție",
    desc: "Aliniere predictibilă, monitorizare atentă.",
    bullets: ["aparat fix", "alignere", "monitorizare"],
    image: "/images/eliance/NED2977-2-2048x1363.jpg",
    alt: "Cabinet modern cu lumină naturală și mobilier negru",
  },
  {
    title: "Implantologie",
    desc: "Planare corectă, soluții stabile.",
    bullets: ["evaluare", "implant", "lucrare protetică"],
    image: "/images/eliance/IMG_7556-1229x1536.jpeg",
    alt: "Cabinet stomatologic cu lumină ambientală și echipamente moderne",
  },
];

export default function Services() {
  const [active, setActive] = useState(0);
  const current = useMemo(() => services[active], [active]);

  return (
    <div>
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="text-[11px] uppercase tracking-wide2 text-black/55">SERVICII</p>
          <h2 className="mt-4 font-display text-3xl tracking-tighter2 md:text-5xl">
            Tot ce ai nevoie, într-un flux simplu.
          </h2>
        </div>
        <a
          href="#programare"
          className="hidden rounded-full border border-black/15 bg-white px-5 py-2 text-[11px] uppercase tracking-wide2 text-black/80 hover:border-black/30 hover:text-black transition md:inline-flex"
        >
          Cere o programare
        </a>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-12">
        {/* list (editorial) */}
        <div className="md:col-span-5">
          <div className="border-t border-line">
            {services.map((s, i) => (
              <button
                key={s.title}
                onClick={() => setActive(i)}
                className={[
                  "w-full text-left py-5 border-b border-line transition",
                  i === active ? "text-black" : "text-black/60 hover:text-black",
                ].join(" ")}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="font-medium">{s.title}</div>
                    <div className="mt-1 text-sm">{s.desc}</div>
                  </div>
                  <span className="text-sm">{i === active ? "—" : "+"}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* feature */}
        <div className="md:col-span-7">
          <div className="relative overflow-hidden rounded-[28px] bg-fog">
            <div className="relative h-[360px] md:h-[460px]">
              <Image
                src={current.image}
                alt={current.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 55vw"
                priority={false}
              />
            </div>
            <div className="p-6 md:p-8">
              <p className="text-[11px] uppercase tracking-wide2 text-black/55">
                {current.title}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-black/75">
                {current.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-black/40" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#programare"
                className="mt-6 inline-flex text-[11px] uppercase tracking-wide2 text-black/70 hover:text-black transition"
              >
                Programează-te →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
