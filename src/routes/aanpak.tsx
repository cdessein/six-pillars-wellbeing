import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import consultationImg from "@/assets/consultation-calm.jpg";
import { Button } from "@/components/ui/button";
import { CONSULTATIONS, SITE_NAME } from "@/data/lifestyle-content";

export const Route = createFileRoute("/aanpak")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: `Aanpak & consulten — ${SITE_NAME}` },
      {
        name: "description",
        content:
          "Ontdek hoe een traject binnen integratieve geneeskunde verloopt: van kennismaking en uitgebreide intake tot persoonlijke begeleiding.",
      },
      { property: "og:title", content: `Aanpak & consulten — ${SITE_NAME}` },
      {
        property: "og:description",
        content:
          "Van kennismaking tot duurzaam leefstijlplan: lees hoe wij werken en wat je van een consult kunt verwachten.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ApproachPage,
});

function ApproachPage() {
  return (
    <>
      <section className="border-b border-border bg-band-tint py-16 md:py-24">
        <div className="container-editorial grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className="text-4xl font-normal leading-tight text-foreground sm:text-5xl">
              Tijd voor het hele verhaal achter je gezondheid
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Geen haastige adviezen of losse hypes, maar rustige medische begeleiding die
              aansluit op jouw klachten, agenda en tempo.
            </p>
          </div>
          <div className="lg:col-span-6">
            <img
              src={consultationImg}
              alt="Rustige spreekkamer met eiken tafel, daglicht en uitzicht op een binnentuin"
              className="aspect-4/3 w-full rounded-lg object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-editorial">
          <h2 className="text-3xl font-normal text-foreground sm:text-4xl">
            Vormen van begeleiding
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {CONSULTATIONS.map((consult) => (
              <div
                key={consult.name}
                className="rounded-lg border border-border bg-card p-6 md:p-7"
              >
                <p className="text-xs font-medium uppercase tracking-wider text-highlight">
                  {consult.duration}
                </p>
                <h3 className="mt-3 text-xl font-normal text-card-foreground">{consult.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {consult.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-band-tint py-16 md:py-20">
        <div className="container-editorial max-w-3xl">
          <p className="text-lg leading-relaxed text-foreground">
            Heb je nog vragen over de werkwijze of raadplegingen? Bekijk onze veelgestelde vragen.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link to="/contact">
                Vraag een kennismaking aan
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/vragen">Bekijk alle vragen</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}