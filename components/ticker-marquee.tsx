const items = [
  "Desarrolladores",
  "Inversores",
  "Arquitectos",
  "ONGs",
  "Asociaciones Vecinales",
  "Codigo Urbanistico",
  "Factibilidades",
  "Tramites GCBA",
]

export function TickerMarquee() {
  return (
    <div className="overflow-hidden border-y border-border py-4 bg-background">
      <div className="animate-ticker flex whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="mx-8 text-xs uppercase tracking-[0.3em] text-muted-foreground flex items-center gap-8"
          >
            {item}
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  )
}
