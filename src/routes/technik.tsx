import { createFileRoute } from "@tanstack/react-router";
import { useRef } from "react";
import { Cpu, Droplets, LayoutGrid } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { RefGallery } from "@/components/RefGallery";
import { useReveal } from "@/lib/useReveal";

export const Route = createFileRoute("/technik")({
  head: () => ({
    meta: [
      { title: "Pooltechnik – pim POOL" },
      {
        name: "description",
        content: "Vollautomatisierte Pooltechnik von pim POOL: Salzelektrolyse, Filter, Wärmepumpe und Mess- und Regeltechnik, sauber verbaut im Technikraum oder Technikschacht.",
      },
    ],
  }),
  component: TechnikPage,
});

const PUNKTE = [
  { icon: Cpu, title: "Vollautomatisiert", text: "Mess- und Regeltechnik hält Salzgehalt, pH-Wert und Temperatur im Gleichgewicht, ohne tägliches Nachjustieren." },
  { icon: Droplets, title: "Salzelektrolyse", text: "Das Chlor entsteht direkt aus dem Salz im Wasser. Kaufen und lagern müssen Sie dafür nichts." },
  { icon: LayoutGrid, title: "Platzsparend", text: "Ob eigener Technikraum, Technikschacht oder Technikecke auf rund 2 × 1 m: Wir planen, was zu Ihrem Haus passt." },
];

function TechnikPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useReveal(rootRef);

  return (
    <div ref={rootRef}>
      <PageHero
        eyebrow="Technik"
        title="Technik, die mitdenkt"
        subtitle="Sauber verbaut, vollautomatisiert und wartungsfreundlich. So sieht die Technik hinter einem pim POOL aus."
        crumbs={[{ label: "Salzwasser-Pools", to: "/poolabdeckungen" }, { label: "Technik" }]}
        image="/images/referenzen/technik/technik-01.jpg"
        ctaLabel="Technikräume ansehen"
        ctaHref="#galerie"
      />

      <section className="container-page py-14 md:py-20">
        <div data-reveal-group className="grid gap-5 md:grid-cols-3">
          {PUNKTE.map((p) => (
            <div key={p.title} data-reveal-item className="rounded-2xl border border-border bg-card p-7 shadow-card">
              <span className="grid size-12 place-items-center rounded-xl bg-[#E6F6FD]">
                <p.icon className="size-6 text-[#0077B6]" strokeWidth={1.6} />
              </span>
              <h3 className="mt-5 text-xl font-bold text-[#0A3A5F]">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="galerie" className="container-page scroll-mt-24 pb-14 md:pb-20">
        <h2 data-reveal className="mb-8 text-center text-3xl font-bold md:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>
          Technikräume aus unseren Projekten
        </h2>
        <RefGallery cat="technik" headings={false} />
      </section>

      <CTASection
        title="Fragen zur Technik?"
        text="Wir zeigen Ihnen gern, welche Technik zu Ihrem Pool und Ihrem Haus passt. Persönlich und kostenfrei."
        primary="Jetzt Beratung anfragen"
      />
    </div>
  );
}
