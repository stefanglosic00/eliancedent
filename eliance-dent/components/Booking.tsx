export default function Booking() {
  return (
    <div className="grid gap-10 md:grid-cols-12">
      <div className="md:col-span-5">
        <p className="text-[11px] uppercase tracking-wide2 text-black/55">PROGRAMARE</p>
        <h2 className="mt-3 font-display text-3xl tracking-tighter2 md:text-4xl">
          Programează-te simplu.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-black/60">
          Lasă datele și revenim cu confirmare. Dacă e urgent, sună direct.
        </p>

        <div className="mt-8 space-y-3">
          <a
            href="tel:+40XXXXXXXXX"
            className="inline-flex w-full items-center justify-center rounded-full bg-ink px-6 py-3 text-[11px] uppercase tracking-wide2 text-white hover:opacity-90 transition"
          >
            Sună acum
          </a>
          <a
            href="https://wa.me/40XXXXXXXXX"
            className="inline-flex w-full items-center justify-center rounded-full border border-black/15 bg-white px-6 py-3 text-[11px] uppercase tracking-wide2 text-black/80 hover:border-black/30 hover:text-black transition"
          >
            WhatsApp
          </a>
          <p className="text-xs text-black/55">
            Înlocuiește numerele de telefon din cod.
          </p>
        </div>
      </div>

      <div className="md:col-span-7">
        <form
          className="rounded-3xl border border-line bg-white p-6 shadow-soft md:p-8"
          method="post"
          action="#"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2">
              <span className="text-[11px] uppercase tracking-wide2 text-black/55">NUME</span>
              <input
                name="name"
                required
                className="h-12 rounded-2xl border border-line px-4 text-sm outline-none focus:border-black/30"
                placeholder="Nume și prenume"
              />
            </label>

            <label className="grid gap-2">
              <span className="text-[11px] uppercase tracking-wide2 text-black/55">TELEFON</span>
              <input
                name="phone"
                required
                className="h-12 rounded-2xl border border-line px-4 text-sm outline-none focus:border-black/30"
                placeholder="07xx xxx xxx"
              />
            </label>

            <label className="grid gap-2 md:col-span-2">
              <span className="text-[11px] uppercase tracking-wide2 text-black/55">SERVICIU</span>
              <select
                name="service"
                className="h-12 rounded-2xl border border-line px-4 text-sm outline-none focus:border-black/30"
                defaultValue="Consultație"
              >
                <option>Consultație</option>
                <option>Igienizare / Profilaxie</option>
                <option>Estetică</option>
                <option>Endodonție</option>
                <option>Ortodonție</option>
                <option>Implantologie</option>
              </select>
            </label>

            <label className="grid gap-2 md:col-span-2">
              <span className="text-[11px] uppercase tracking-wide2 text-black/55">MESAJ</span>
              <textarea
                name="message"
                rows={5}
                className="rounded-2xl border border-line px-4 py-3 text-sm outline-none focus:border-black/30"
                placeholder="Spune-ne pe scurt ce te interesează."
              />
            </label>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-[11px] uppercase tracking-wide2 text-white hover:opacity-90 transition"
            >
              Trimite cererea
            </button>
            <p className="text-xs text-black/55">
              (La nevoie, conectăm form-ul la email / CRM / GoHighLevel.)
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
