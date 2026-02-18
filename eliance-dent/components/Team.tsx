const team = [
  {
    name: "Dr. Nume Prenume",
    role: "Medic stomatolog",
    note: "Abordare calmă, explicații clare, planuri simple.",
  },
  {
    name: "Dr. Nume Prenume",
    role: "Ortodonție",
    note: "Tratament predictibil, monitorizare atentă.",
  },
  {
    name: "Asistent(ă) Nume",
    role: "Asistență medicală",
    note: "Flux eficient, confort, grijă la detalii.",
  },
];

export default function Team() {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-wide2 text-black/55">ECHIPA</p>
      <div className="mt-3 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <h2 className="font-display text-3xl tracking-tighter2 md:text-4xl">
          Oameni buni. Lucru curat.
        </h2>
        <p className="max-w-xl text-sm text-black/60">
          Comunicăm simplu, fără presiune. Alegi informat, cu pași clari.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {team.map((t) => (
          <div key={t.name} className="rounded-3xl border border-line bg-white p-7 shadow-soft">
            <div className="h-12 w-12 rounded-full bg-black/10" />
            <div className="mt-5 text-base font-medium">{t.name}</div>
            <div className="mt-1 text-sm text-black/60">{t.role}</div>
            <p className="mt-4 text-sm leading-relaxed text-black/70">{t.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
