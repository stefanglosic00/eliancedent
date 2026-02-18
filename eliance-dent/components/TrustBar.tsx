const items = [
  { title: "Plan clar", desc: "Explicăm opțiunile și pașii" },
  { title: "Radiografie", desc: "Diagnostic rapid, precis" },
  { title: "Profilaxie", desc: "Prevenție înainte de tratament" },
  { title: "Estetică", desc: "Rezultate naturale, curate" },
  { title: "Urgențe", desc: "Programări rapide (când e posibil)" },
];

export default function TrustBar() {
  return (
    <div className="grid gap-0 md:grid-cols-5">
      {items.map((i, idx) => (
        <div
          key={i.title}
          className={[
            "py-6",
            idx !== 0 ? "md:pl-6 md:border-l md:border-line" : "",
          ].join(" ")}
        >
          <div className="text-[11px] uppercase tracking-wide2 text-black/55">
            {i.title}
          </div>
          <div className="mt-2 text-sm text-black/70">{i.desc}</div>
        </div>
      ))}
    </div>
  );
}
