import type { ReactNode } from "react"

export function PageHero({
  eyebrow,
  title,
  description,
  aside,
  blue = false,
}: {
  eyebrow?: string
  title: ReactNode
  description: string
  aside?: ReactNode
  blue?: boolean
}) {
  return (
    <section
      className={`px-5 pb-16 pt-36 md:px-10 md:pb-20 md:pt-44 ${
        blue ? "mx-3 mt-3 rounded-3xl bg-blue text-foreground" : "bg-background"
      }`}
    >
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.35fr_1fr] md:items-end">
        <div>
          {eyebrow ? (
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.18em] text-foreground/60">
              ( {eyebrow} )
            </p>
          ) : null}
          <h1 className="display text-6xl sm:text-7xl md:text-8xl lg:text-9xl">{title}</h1>
        </div>
        <div className="max-w-xl md:justify-self-end">
          <p className="text-base font-medium leading-7 text-foreground/65">{description}</p>
          {aside ? <div className="mt-5">{aside}</div> : null}
        </div>
      </div>
    </section>
  )
}
