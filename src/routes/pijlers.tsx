import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PILLARS, SITE_NAME } from "@/data/lifestyle-content";

export const Route = createFileRoute("/pijlers")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: `De zes pijlers van integratieve geneeskunde — ${SITE_NAME}` },
      {
        name: "description",
        content:
          "Lees hoe voeding, beweging, slaap, stressreductie, sociale verbinding en middelen samen het fundament vormen van integratieve geneeskunde.",
      },
      { property: "og:title", content: `De zes pijlers — ${SITE_NAME}` },
      {
        property: "og:description",
        content:
          "De zes wetenschappelijk onderbouwde pijlers van integratieve geneeskunde overzichtelijk uitgelegd.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PillarsPage,
});

function PillarsPage() {
  return (
    <>
      <section className="border-b border-border bg-band-tint py-16 md:py-24">
        <div className="container-editorial max-w-3xl">
          <h1 className="text-4xl font-normal leading-tight text-foreground sm:text-5xl">
            De zes pijlers van integratieve geneeskunde
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Internationaal onderzoek binnen de integratieve geneeskunde laat zien dat zes
            samenhangende leefstijlfactoren de kern vormen van herstel, preventie en
            dagelijkse vitaliteit.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="container-editorial divide-y divide-border">
          {PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              id={pillar.id}
              className="grid gap-6 py-10 first:pt-0 last:pb-0 md:grid-cols-12 md:gap-10 md:py-14"
            >
              <div className="md:col-span-4">
                <span className="text-sm font-medium tracking-wide text-highlight">
                  {pillar.number}
                </span>
                <h2 className="mt-2 text-2xl font-normal text-foreground sm:text-3xl">
                  {pillar.title}
                </h2>
              </div>

              <div className="md:col-span-8">
                <p className="text-base leading-relaxed text-foreground md:text-lg">
                  {pillar.detail}
                </p>
                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {pillar.focusPoints.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-highlight"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-band-deep py-16 text-band-deep-foreground md:py-20">
        <div className="container-editorial flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="text-3xl font-normal sm:text-4xl">
              Benieuwd welke pijler bij jou het meeste verschil maakt?
            </h2>
            <p className="mt-3 text-base text-band-deep-muted">
              In een kennismaking verkennen we samen waar voor jou de snelste en meest
              haalbare winst ligt.
            </p>
          </div>
          <Button asChild variant="bandLight" size="lg">
            <Link to="/contact">
              Plan kennismaking
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}