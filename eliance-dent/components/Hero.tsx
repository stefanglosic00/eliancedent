import Image from "next/image";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-stretch gap-10 px-5 py-14 md:grid-cols-12 md:px-8 md:py-20">
        <div className="md:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs text-black/70">
            <span className="h-1.5 w-1.5 rounded-full bg-black/70" />
            Clinică dentară modernă
          </div>

          <h1 className="mt-6 font-display text-[44px] leading-[0.95] tracking-tighter2 md:text-[72px]">
            Design curat.
            <br />
            Tratamente precise.
          </h1>

          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-black/60 md:text-[16px]">
            Experiență premium într-un spațiu minimalist. Plan de tratament clar, opțiuni complete și programări rapide.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#programare"
              className="inline-flex items-center justify-center rounded-full bg-ink px-7 py-3 text-[11px] uppercase tracking-wide2 text-white hover:opacity-90 transition"
            >
              Programează-te
            </a>
            <a
              href="#preturi"
              className="inline-flex items-center justify-center rounded-full border border-black/15 bg-white px-7 py-3 text-[11px] uppercase tracking-wide2 text-black/80 hover:border-black/30 hover:text-black transition"
            >
              Vezi prețuri
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-line pt-8">
            <div>
              <div className="text-sm font-medium">Sterilizare</div>
              <div className="text-xs text-black/60">protocol strict</div>
            </div>
            <div>
              <div className="text-sm font-medium">Tehnologie</div>
              <div className="text-xs text-black/60">diagnostic modern</div>
            </div>
            <div>
              <div className="text-sm font-medium">Fără grabă</div>
              <div className="text-xs text-black/60">explicat, pe înțeles</div>
            </div>
          </div>
        </div>

        <div className="md:col-span-6 md:pl-8">
          <div className="relative h-[520px] md:h-[640px] overflow-hidden rounded-[28px] bg-fog">
            <Image
              src="/images/eliance/IMG_7526-1229x1536.jpeg"
              alt="Recepția clinicii Eliance Dent, interior minimalist alb-negru"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 52vw"
            />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="relative h-[120px] md:h-[140px] overflow-hidden rounded-2xl bg-fog">
              <Image
                src="/images/eliance/NED4413-Enhanced-NR-1536x1022.jpg"
                alt="Tratament stomatologic în desfășurare, echipă medicală și pacient"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 26vw"
              />
            </div>
            <div className="relative h-[120px] md:h-[140px] overflow-hidden rounded-2xl bg-fog">
              <Image
                src="/images/eliance/NED2902-2048x1363.jpg"
                alt="Cabinet stomatologic modern, mobilier negru mat și echipament alb"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 26vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
