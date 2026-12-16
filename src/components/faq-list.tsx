import { Plus } from "lucide-react"
import { useState } from "react"

export type Faq = { question: string; answer: string }

export function FaqList({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const expanded = open === index
        return (
          <div key={item.question} className="overflow-hidden rounded-2xl border border-foreground/5 bg-panel">
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? null : index)}
              className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left font-bold text-foreground md:px-7 md:py-6"
            >
              <span>{item.question}</span>
              <Plus className={`size-5 shrink-0 transition-transform ${expanded ? "rotate-45 text-blue" : ""}`} />
            </button>
            {expanded ? (
              <p className="px-5 pb-6 text-sm leading-7 text-foreground/60 md:px-7 md:text-base">
                {item.answer}
              </p>
            ) : null}
          </div>
        )
      })}
    </div>
  )
}
