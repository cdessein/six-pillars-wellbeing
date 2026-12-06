import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import portretImg from "@/assets/praktijk-sanitas-portret.jpg";
import { ABOUT_PARAGRAPHS, ABOUT_WORKING_NOTE, SITE_NAME } from "@/data/lifestyle-content";

export const Route = createFileRoute("/wie-ben-ik")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: `Wie ben ik — ${SITE_NAME}` },
      {
        name: "description",
        content:
          "36 jaar huisartsenervaring in Izegem en een verruimde kijk op gezondheid: lees hoe mijn medische achtergrond mijn werkwijze bepaalt.",
      },
      { property: "og:title", content: `Wie ben ik — ${SITE_NAME}` },
      {
        property: "og:description",
        content:
          "Van 36 jaar huisartsenpraktijk naar integratieve geneeskunde: de mens achter Praktijk Sanitas.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="border-b border-border bg-band-tint py-16 md:py-24">
        <div className="container-editorial grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_22rem] md:gap-14">
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-highlight">
              Over de praktijk
            </p>
            <h1 className="mt-3 text-4xl font-normal leading-tight text-foreground sm:text-5xl">
              Wie ben ik?
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Een huisartsenloopbaan van 36 jaar, vandaag verder gezet met een verruimde blik op
              gezondheid en herstel.
            </p>
          </div>
          <figure className="w-full max-w-sm justify-self-start md:max-w-none md:justify-self-end">
            <img
              src={portretImg}
              alt="De huisarts achter Praktijk Sanitas aan zee"
              className="w-full rounded-lg object-cover ring-1 ring-primary/20"
            />
          </figure>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-editorial max-w-3xl">
          <div className="space-y-7">
            {ABOUT_PARAGRAPHS.map((paragraph) => (
              <p
                key={paragraph.slice(0, 32)}
                className="text-base leading-relaxed text-muted-foreground md:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-12 rounded-lg border border-border bg-card p-6 md:p-8">
            <p className="text-xs font-medium uppercase tracking-wider text-highlight">
              Werken in de praktijk en online
            </p>
            <p className="mt-3 text-base leading-relaxed text-card-foreground md:text-lg">
              {ABOUT_WORKING_NOTE}
            </p>
          </div>

          <div className="mt-10">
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
