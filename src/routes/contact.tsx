import { createFileRoute } from "@tanstack/react-router"
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react"
import { PageHero } from "@/components/page-hero"

const whatsapp = "https://wa.me/254758958928?text=Hi%20Ken%20Designers%2C%20I%27m%20interested%20in%20a%20new%20website."

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Talk to Us — Ken Designers" },
      { name: "description", content: "Discuss your website, online store, app, POS system or custom software directly with Ken Murithi in Nairobi." },
      { property: "og:title", content: "Talk to Ken Designers" },
      { property: "og:description", content: "Tell us what you want to build. You will talk directly to the founder and lead developer." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://kendesigners.com/studio/ken-suit.webp" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://kendesigners.com/studio/ken-suit.webp" },
    ],
  }),
  component: ContactPage,
})

function ContactPage() {
  return (
    <main>
      <PageHero title={<>Talk to us<span className="text-blue">.</span></>} description="Tell us what your business needs online. You will talk directly to Ken, the person who leads the design and writes the code." />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-28 md:grid-cols-[0.85fr_1.15fr] md:px-8">
        <figure>
          <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-panel">
            <img src="https://kendesigners.com/studio/ken-suit.webp" alt="Ken Murithi, founder and lead developer of Ken Designers, in a black suit" width={1000} height={1250} fetchPriority="high" className="size-full object-cover object-top" />
          </div>
          <figcaption className="mt-5"><strong className="block text-lg">Ken Murithi</strong><span className="mt-1 block text-sm text-foreground/50">Founder & Lead Developer. You will talk to me directly.</span></figcaption>
        </figure>
        <div className="flex flex-col justify-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">( Choose your easiest route )</p>
          <h2 className="display mt-5 text-5xl md:text-7xl">A real conversation, not a ticket queue.</h2>
          <div className="mt-10 space-y-3">
            <a href={whatsapp} target="_blank" rel="noreferrer" className="group flex items-center gap-5 rounded-3xl bg-blue p-6 text-foreground">
              <MessageCircle className="size-7 shrink-0" />
              <span className="grow"><strong className="block text-lg">WhatsApp Ken</strong><span className="mt-1 block text-sm text-foreground/70">Usually the quickest way to start</span></span>
              <ArrowUpRight className="size-6 transition-transform group-hover:rotate-45" />
            </a>
            <a href="tel:+254758958928" className="group flex items-center gap-5 rounded-3xl border border-foreground/10 bg-panel p-6">
              <Phone className="size-7 shrink-0 text-violet" />
              <span className="grow"><strong className="block text-lg">Call +254 758 958 928</strong><span className="mt-1 block text-sm text-foreground/50">Nairobi · Kenya</span></span>
              <ArrowUpRight className="size-6 transition-transform group-hover:rotate-45" />
            </a>
            <a href="mailto:ken@kendesigners.com" className="group flex items-center gap-5 rounded-3xl border border-foreground/10 bg-panel p-6">
              <Mail className="size-7 shrink-0 text-yellow" />
              <span className="min-w-0 grow"><strong className="block break-all text-lg">ken@kendesigners.com</strong><span className="mt-1 block text-sm text-foreground/50">For briefs, documents and detailed questions</span></span>
              <ArrowUpRight className="size-6 shrink-0 transition-transform group-hover:rotate-45" />
            </a>
          </div>
          <p className="mt-8 text-sm leading-7 text-foreground/50">Useful details to include: what your business sells, what you want the new system to do, your existing website if you have one, your budget range and your preferred launch date.</p>
        </div>
      </section>
    </main>
  )
}
