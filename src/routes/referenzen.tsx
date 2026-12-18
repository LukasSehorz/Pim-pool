import { createFileRoute } from "@tanstack/react-router";
import { useRef } from "react";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { RefGallery } from "@/components/RefGallery";
import { useReveal } from "@/lib/useReveal";

export const Route = createFileRoute("/referenzen")({
  head: () => ({
    meta: [
      { title: "Referenzen – pim POOL" },
      {
        name: "description",
        content: "Echte Projekte von pim POOL: Salzwasser-Pools, Innenpools und Renovierungen bei unseren Kunden in Oberbayern.",
      },
    ],
  }),
  component: ReferenzenPage,
});

function ReferenzenPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useReveal(rootRef);

  return (
    <div ref={rootRef}>
      <PageHero
        eyebrow="Referenzen"
        title="Pools, die wir gebaut haben"
        subtitle="Echte Projekte bei unseren Kunden, fotografiert direkt auf der Baustelle und im fertigen Garten."
        crumbs={[{ label: "Salzwasser-Pools", to: "/poolabdeckungen" }, { label: "Referenzen" }]}
        image="/images/referenzen/poolprojekte/fertig-01.jpg"
        ctaLabel="Projekte ansehen"
        ctaHref="#galerie"
      />

      <section id="galerie" className="container-page scroll-mt-24 py-14 md:py-20">
        <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
          Außenpools, Innenpools, Renovierungen und der Weg von der 3D-Planung bis zum fertigen Becken. Klicken Sie auf ein Bild für die Großansicht.
        </p>
        <RefGallery cat="poolprojekte" />
      </section>

      <CTASection
        title="Ihr Pool könnte der nächste sein."
        text="Erzählen Sie uns von Ihrem Garten und Ihren Wünschen. Wir planen Ihren Salzwasser-Pool persönlich und kostenfrei."
        primary="Jetzt Beratung anfragen"
      />
    </div>
  );
}
