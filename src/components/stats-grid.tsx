const stats = [
  { label: "Businesses served", value: "300+", text: "Websites, stores, apps and systems across Kenya and beyond" },
  { label: "National awards won", value: "04×", text: "Best Software Firm + Best Software Developer of the Year 2026" },
  { label: "Counties our stores ship to", value: "47", text: "Delivery logic modelled for all of Kenya" },
]

export function StatsGrid() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <article key={stat.label} className="rounded-3xl border border-foreground/5 bg-panel p-8 md:p-10">
            <p className="mb-8 text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">{stat.label}</p>
            <p className="display text-7xl text-foreground md:text-8xl">{stat.value}</p>
            <p className="mt-8 text-sm font-medium leading-6 text-foreground/55">{stat.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
