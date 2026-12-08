import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, ExternalLink, Mail, MapPin, Monitor } from "lucide-react";

import consultationImg from "@/assets/consultation-calm.jpg";
import { Button } from "@/components/ui/button";
import {
  CARE_TRACKS,
  FIDLAB_URL,
  FOLLOW_UP_CONSULTATION,
  INTRO_CONSULTATION,
  ON_SITE_NOTE,
  SITE_NAME,
  type SingleConsultation,
  type StepPlace,
} from "@/data/lifestyle-content";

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
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Van een eerste kennismaking tot een volledig traject: kies de vorm die past bij jouw
            vraag.
          </p>

          <div className="mt-10">
            <ConsultationCard consult={INTRO_CONSULTATION} label="Kennismaking" />
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {CARE_TRACKS.map((track) => (
              <article
                key={track.id}
                className="flex flex-col rounded-lg border border-border bg-card p-6 md:p-8"
              >
                <p className="text-xs font-medium uppercase tracking-wider text-highlight">
                  Traject in 3 stappen
                </p>
                <h3 className="mt-3 text-2xl font-normal text-card-foreground">{track.title}</h3>
                <p className="mt-3 inline-flex w-fit rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                  {track.audience}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{track.intro}</p>

                <ol className="mt-8 space-y-0">
                  {track.steps.map((step, i) => (
                    <li key={step.number} className="relative flex gap-4 pb-8 last:pb-0">
                      {i < track.steps.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="absolute left-4 top-9 bottom-0 w-px bg-border"
                        />
                      )}
                      <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground">
                        {step.number}
                      </span>
                      <div className="min-w-0 pt-1">
                        <h4 className="text-base font-medium text-card-foreground">
                          <span className="sr-only">Stap {step.number}: </span>
                          {step.title}
                        </h4>
                        <MetaRow places={step.places} duration={step.duration} />
                        <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
                          {step.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                        {step.fidlab && (
                          <a
                            href={FIDLAB_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary underline-offset-4 hover:underline"
                          >
                            Meer over Fidlab
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>

          <div className="mt-6">
            <ConsultationCard consult={FOLLOW_UP_CONSULTATION} label="Na je traject" />
          </div>

          <p className="mt-8 flex items-start gap-2 text-sm text-muted-foreground">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-highlight" aria-hidden="true" />
            {ON_SITE_NOTE}
          </p>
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
const PLACE_LABELS: Record<StepPlace, string> = {
  locatie: "Op locatie",
  online: "Online",
  email: "Via e-mail",
};

const PLACE_ICONS = { locatie: MapPin, online: Monitor, email: Mail } as const;

function MetaRow({ places, duration }: { places: StepPlace[]; duration?: string | undefined }) {
  return (
    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-medium text-foreground">
      {places.map((place) => {
        const Icon = PLACE_ICONS[place];
        return (
          <span key={place} className="inline-flex items-center gap-1.5">
            <Icon className="h-3.5 w-3.5 text-highlight" aria-hidden="true" />
            {PLACE_LABELS[place]}
          </span>
        );
      })}
      {duration && (
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-highlight" aria-hidden="true" />
          {duration}
        </span>
      )}
    </div>
  );
}

function ConsultationCard({ consult, label }: { consult: SingleConsultation; label: string }) {
  const places =
    consult === INTRO_CONSULTATION ? null : consult.places;
  return (
    <article className="grid gap-4 rounded-lg border border-border bg-card p-6 md:grid-cols-12 md:items-center md:p-7">
      <div className="md:col-span-5">
        <p className="text-xs font-medium uppercase tracking-wider text-highlight">{label}</p>
        <h3 className="mt-2 text-xl font-normal text-card-foreground">{consult.title}</h3>
        {places ? (
          <MetaRow places={places} duration={consult.duration} />
        ) : (
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-medium text-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Monitor className="h-3.5 w-3.5 text-highlight" aria-hidden="true" />
              Online of telefonisch
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-highlight" aria-hidden="true" />
              {consult.duration}
            </span>
          </div>
        )}
      </div>
      <div className="md:col-span-7">
        <p className="text-sm leading-relaxed text-muted-foreground">{consult.summary}</p>
        {consult.note && (
          <p className="mt-2 text-sm font-medium text-foreground">{consult.note}</p>
        )}
      </div>
    </article>
  );
}
