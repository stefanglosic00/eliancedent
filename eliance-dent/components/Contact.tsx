export default function Contact() {
  return (
    <div className="grid gap-10 md:grid-cols-12">
      <div className="md:col-span-6">
        <p className="text-[11px] uppercase tracking-wide2 text-white/70">CONTACT</p>
        <h2 className="mt-3 font-display text-3xl tracking-tighter2 md:text-4xl">
          Te așteptăm.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-white/70">
          Adaugă aici adresa exactă, programul și datele de contact.
        </p>

        <div className="mt-8 grid gap-4">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="text-[11px] uppercase tracking-wide2 text-white/60">ADRESĂ</div>
            <div className="mt-2 text-sm text-white/85">București, ...</div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="text-[11px] uppercase tracking-wide2 text-white/60">PROGRAM</div>
            <div className="mt-2 text-sm text-white/85">
              L–V: 09:00–19:00 <br /> S: 10:00–14:00
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="text-[11px] uppercase tracking-wide2 text-white/60">TELEFON</div>
            <a className="mt-2 inline-flex text-sm text-white/85 hover:text-white" href="tel:+40XXXXXXXXX">
              +40 XXX XXX XXX
            </a>
          </div>
        </div>
      </div>

      <div className="md:col-span-6">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-3">
          <div className="aspect-[16/12] w-full overflow-hidden rounded-2xl bg-black/20">
            {/* Înlocuiește cu embed map când ai link-ul final */}
            <div className="flex h-full items-center justify-center text-sm text-white/60">
              Hartă (Google Maps embed)
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <a
            href="#programare"
            className="inline-flex flex-1 items-center justify-center rounded-full bg-white px-6 py-3 text-sm text-ink hover:opacity-90 transition"
          >
            Programare
          </a>
          <a
            href="https://maps.google.com"
            className="inline-flex flex-1 items-center justify-center rounded-full border border-white/15 bg-transparent px-6 py-3 text-sm text-white/85 hover:text-white hover:border-white/25 transition"
          >
            Deschide în Maps
          </a>
        </div>
      </div>
    </div>
  );
}
