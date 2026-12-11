import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import consultationImg from "@/assets/consultation-calm.jpg";
import heroImg from "@/assets/hero-lifestyle.jpg";
import { Button } from "@/components/ui/button";
import { APPROACH_STEPS, PILLARS, SITE_NAME } from "@/data/lifestyle-content";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: `${SITE_NAME} — Integratieve geneeskunde` },
      {
        name: "description",
        content:
          `Integratieve geneeskunde bij ${SITE_NAME}: wetenschappelijk onderbouwde begeleiding op voeding, beweging, slaap, stress en herstel.`,
      },
      { property: "og:title", content: `${SITE_NAME} — Integratieve geneeskunde` },
      {
        property: "og:description",
        content:
          "Gezondheid begint bij hoe je leeft. Ontdek de zes pijlers van integratieve geneeskunde en plan een kennismaking.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative flex min-h-[80vh] items-end overflow-hidden bg-hero-surface py-16 md:min-h-[86vh] md:items-center md:py-24">
        <img
          src={heroImg}
          alt="Ochtendlicht over een rustig kustpad tussen berken en duingras"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="hero-scrim absolute inset-0" aria-hidden="true" />

        <div className="container-editorial relative z-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-hero-muted">
              Integratieve geneeskunde
            </p>
            <h1 className="mt-4 text-5xl font-normal leading-[1.05] text-hero-foreground sm:text-6xl lg:text-7xl">
              Gezondheid begint bij hoe je leeft.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-hero-muted sm:text-lg">
              Wetenschappelijk onderbouwde medische begeleiding die niet alleen symptomen
              behandelt, maar werkt aan de dagelijkse oorzaken achter herstel en energie.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild variant="hero" size="lg">
                <Link to="/contact">
                  Plan een kennismaking
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="heroOutline" size="lg">
                <Link to="/pijlers">Ontdek de zes pijlers</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-28">
        <div className="container-editorial grid gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <h2 className="text-3xl font-normal leading-tight text-foreground sm:text-4xl">
              Medische zorg met ruimte voor de oorzaak
            </h2>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-muted-foreground md:col-span-7 md:text-lg">
            <p>
              Veel aanhoudende klachten — van vermoeidheid en verstoorde slaap tot hoge
              bloeddruk en stofwisselingsproblemen — hangen nauw samen met hoe we eten,
              bewegen, rusten en omgaan met spanning.
            </p>
            <p>
              Integratieve geneeskunde gebruikt bewezen leefstijlinterventies als volwaardig
              onderdeel van de behandeling. Praktisch, haalbaar en altijd afgestemd op jouw
              medische situatie.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-band-tint py-16 md:py-28">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-xl">
              <h2 className="text-3xl font-normal leading-tight text-foreground sm:text-4xl">
                De zes pijlers van integratieve geneeskunde
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                Elke pijler beïnvloedt de andere. Samen vormen ze een praktisch kompas voor
                duurzame gezondheid.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary/35"
              >
                <span className="text-xs font-medium tracking-wider text-highlight">
                  {pillar.number}
                </span>
                <h3 className="mt-2.5 text-xl font-normal text-card-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {pillar.shortText}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Button asChild variant="link" className="group min-h-11 justify-start px-0">
              <Link to="/pijlers">
                Lees de volledige uitleg
                <ArrowRight aria-hidden="true" className="transition-transform motion-safe:group-hover:translate-x-1 motion-reduce:transition-none" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-28">
        <div className="container-editorial grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <img
              src={consultationImg}
              alt="Lichte spreekkamer met eiken tafel, kop thee en uitzicht op groen"
              className="aspect-4/3 w-full rounded-lg object-cover"
            />
          </div>

          <div className="lg:col-span-6">
            <h2 className="text-3xl font-normal leading-tight text-foreground sm:text-4xl">
              Van inzicht naar blijvende gewoonten
            </h2>
            <ol className="mt-8 space-y-6">
              {APPROACH_STEPS.map((item) => (
                <li key={item.step} className="border-t border-border pt-5">
                  <span className="text-xs font-medium uppercase tracking-wider text-highlight">
                    {item.step}
                  </span>
                  <h3 className="mt-1 text-lg font-normal text-foreground">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
            <div className="mt-8">
              <Button asChild variant="link" className="group min-h-11 justify-start px-0">
                <Link to="/aanpak">
                  Bekijk onze aanpak
                  <ArrowRight aria-hidden="true" className="transition-transform motion-safe:group-hover:translate-x-1 motion-reduce:transition-none" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-band-deep py-16 text-band-deep-foreground md:py-24">
        <div className="container-editorial flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="text-3xl font-normal sm:text-4xl">
              Zet de eerste stap in jouw eigen tempo
            </h2>
            <p className="mt-3 text-base text-band-deep-muted">
              Plan een vrijblijvend kennismakingsgesprek van 20 minuten om te bespreken wat
              integratieve geneeskunde voor jou kan betekenen.
            </p>
          </div>
          <Button asChild variant="bandLight" size="lg">
            <Link to="/contact">
              Kennismaking aanvragen
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
