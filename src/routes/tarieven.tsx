import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { TARIFF_TRACKS } from "@/config/pricing";
import {
  SITE_NAME,
  TARIFF_EXCLUSIONS,
  TARIFF_INCLUDED,
  TARIFF_PAYMENT_PARAGRAPHS,
} from "@/data/lifestyle-content";

export const Route = createFileRoute("/tarieven")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: `Tarieven — ${SITE_NAME}` },
      {
        name: "description",
        content:
          "Bekijk de tarieven van het preventieve traject en het uitgebreide begeleidingstraject bij Praktijk Sanitas, met een duidelijke uitleg over wat is inbegrepen.",
      },
      { property: "og:title", content: `Tarieven — ${SITE_NAME}` },
      {
        property: "og:description",
        content:
          "Transparante tarieven voor begeleiding binnen integratieve geneeskunde, inclusief uitleg over betaling en bijkomende kosten.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TariffsPage,
});

function formatAmount(amount: number) {
  return `€ ${amount}`;
}

function TariffsPage() {
  return (
    <>
      <section className="border-b border-border bg-band-tint py-16 md:py-24">
        <div className="container-editorial max-w-3xl">
          <h1 className="text-4xl font-normal leading-tight text-foreground sm:text-5xl">
            Tarieven
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            De tarieven zijn opgebouwd volgens twee mogelijke begeleidingstrajecten, afhankelijk van
            jouw hulpvraag en de gewenste mate van begeleiding.
          </p>
        </div>
      </section>

      <section aria-label="Tarieven per begeleidingstraject" className="py-16 md:py-24">
        <div className="container-editorial grid gap-6 lg:grid-cols-2">
          {TARIFF_TRACKS.map((track) => (
            <article
              key={track.id}
              className="flex flex-col rounded-lg border border-border bg-card p-6 md:p-8"
            >
              <h2 className="text-2xl font-normal leading-snug text-card-foreground sm:text-3xl">
                {track.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {track.description}
              </p>

              <dl className="mt-8 border-t border-border">
                {track.consultations.map((consultation) => (
                  <div
                    key={consultation.label}
                    className={`flex items-center justify-between gap-4 border-b border-border py-4 ${
                      consultation.optional ? "text-muted-foreground" : "text-foreground"
                    }`}
                  >
                    <dt className="text-sm sm:text-base">
                      {consultation.label}
                      {consultation.optional ? (
                        <span className="ml-2 inline-flex rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
                          facultatief
                        </span>
                      ) : null}
                    </dt>
                    <dd className="shrink-0 text-lg font-medium tabular-nums">
                      {formatAmount(consultation.amount)}
                    </dd>
                  </div>
                ))}
              </dl>

              <dl className="mt-auto space-y-3 pt-7">
                {track.totals.map((total) => (
                  <div
                    key={total.consultations}
                    className="flex items-baseline justify-between gap-4"
                  >
                    <dt className="text-sm font-medium text-foreground sm:text-base">
                      Totaal bij {total.consultations} raadplegingen
                    </dt>
                    <dd className="shrink-0 font-display text-2xl font-medium tabular-nums text-primary">
                      {formatAmount(total.amount)}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="inbegrepen-titel"
        className="border-y border-border bg-band-tint py-16 md:py-20"
      >
        <div className="container-editorial grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 id="inbegrepen-titel" className="text-3xl font-normal text-foreground sm:text-4xl">
              Wat is inbegrepen?
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-base leading-relaxed text-muted-foreground">
              De tarieven omvatten de volledige dienstverlening rond jouw raadpleging, zowel vóór, tijdens als na het persoonlijke contact.
            </p>
            <ul className="mt-6 space-y-4">
              {TARIFF_INCLUDED.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-base leading-relaxed text-foreground"
                >
                  <Check className="mt-1 h-5 w-5 shrink-0 text-highlight" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-editorial grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div aria-labelledby="betaling-titel">
            <h2 id="betaling-titel" className="text-3xl font-normal text-foreground">
              Hoe werkt de betaling?
            </h2>
            <div className="mt-5 space-y-4">
              {TARIFF_PAYMENT_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div
            aria-labelledby="niet-inbegrepen-titel"
            className="border-t border-border pt-10 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0"
          >
            <h2 id="niet-inbegrepen-titel" className="text-3xl font-normal text-foreground">
              Wat is niet inbegrepen?
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              De volgende kosten zijn niet opgenomen in de tarieven:
            </p>
            <ul className="mt-5 list-disc space-y-3 pl-5 text-base leading-relaxed text-muted-foreground marker:text-highlight">
              {TARIFF_EXCLUSIONS.map((item) => (
                <li key={item.title}>
                  <strong className="font-medium text-foreground">{item.title}</strong>{" "}
                  {item.description}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
