import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FAQS, SITE_NAME } from "@/data/lifestyle-content";

export const Route = createFileRoute("/vragen")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: `Veelgestelde vragen — ${SITE_NAME}` },
      {
        name: "description",
        content:
          "Antwoorden op veelgestelde vragen over integratieve geneeskunde, de werkwijze en raadplegingen bij Praktijk Sanitas.",
      },
      { property: "og:title", content: `Veelgestelde vragen — ${SITE_NAME}` },
      {
        property: "og:description",
        content: "Praktische antwoorden over de werkwijze en raadplegingen bij Praktijk Sanitas.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: QuestionsPage,
});

function QuestionsPage() {
  return (
    <>
      <section className="border-b border-border bg-band-tint py-16 md:py-24">
        <div className="container-editorial max-w-3xl">
          <h1 className="text-4xl font-normal leading-tight text-foreground sm:text-5xl">
            Veelgestelde vragen
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Hier vind je antwoorden op vragen die vaak gesteld worden over de werkwijze en
            raadplegingen.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-editorial max-w-3xl">
          <div className="divide-y divide-border border-y border-border">
            {FAQS.map((faq) => (
              <details key={faq.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-left text-base font-medium text-foreground md:text-lg [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180 md:mt-1"
                  />
                </summary>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground md:max-w-3xl">
                  {faq.answer.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </details>
            ))}
          </div>

          <p className="mt-10 text-base text-muted-foreground">
            Staat je vraag er niet tussen? Neem gerust contact op.
          </p>
          <div className="mt-5">
            <Button asChild size="lg">
              <Link to="/contact">
                Vraag een kennismaking aan
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
