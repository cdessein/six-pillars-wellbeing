import { useState, type FormEvent } from "react";
import { submitContactForm } from "@/contact";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PRACTICE_INFO, SITE_NAME } from "@/data/lifestyle-content";

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

type FormErrors = Partial<Record<keyof ContactFormState, string>>;

const INITIAL_FORM: ContactFormState = {
  name: "",
  email: "",
  phone: "",
  topic: "Kennismakingsgesprek",
  message: "",
};

export function validateContactForm(values: ContactFormState): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Vul je naam in (minimaal 2 tekens).";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(values.email.trim())) {
    errors.email = "Vul een geldig e-mailadres in.";
  }

  const trimmedPhone = values.phone.trim();
  if (trimmedPhone.length > 0 && !/^[+\d\s()-]{8,20}$/.test(trimmedPhone)) {
    errors.phone = "Vul een geldig telefoonnummer in of laat het veld leeg.";
  }

  if (values.message.trim().length < 10) {
    errors.message = "Geef een korte toelichting van minimaal 10 tekens.";
  }

  return errors;
}

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: `Contact & kennismaking — ${SITE_NAME}` },
      {
        name: "description",
        content:
          `Vraag vrijblijvend een kennismakingsgesprek of intake aan bij ${SITE_NAME} voor integratieve geneeskunde.`,
      },
      { property: "og:title", content: `Contact & kennismaking — ${SITE_NAME}` },
      {
        property: "og:description",
        content: "Neem contact op of vraag een eerste kennismakingsgesprek aan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [values, setValues] = useState<ContactFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
 async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const nextErrors = validateContactForm(values);
  setErrors(nextErrors);

  if (Object.keys(nextErrors).length > 0) {
    return;
  }

  setIsSubmitting(true);
  setSubmitError(null);

  try {
    const result = await submitContactForm({
      data: {
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        topic: values.topic as
          | "Kennismakingsgesprek"
          | "Uitgebreide intake"
          | "Algemene vraag",
        message: values.message.trim(),
      },
    });

    setSubmittedName(values.name.trim());
    setValues(INITIAL_FORM);
    if (!result.confirmationSent) {
  setSubmitError(
    "Je aanvraag is ontvangen, maar de automatische ontvangstbevestiging kon niet worden verzonden.",
  );
  }
  } catch (error) {
    console.error("Contactformulier:", error);
    setSubmitError(
      "Je aanvraag kon momenteel niet worden verzonden. Probeer het later opnieuw.",
    );
  } finally {
    setIsSubmitting(false);
  }
}

  return (
    <section className="py-14 md:py-24">
      <div className="container-editorial grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h1 className="text-[clamp(1.75rem,10vw,2.25rem)] font-normal leading-tight text-foreground sm:text-5xl">
            <span className="whitespace-nowrap">Plan een raadpleging</span>{" "}
            <span className="whitespace-nowrap">of stel je vraag</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            Stel je vraag of vraag een oriënterend gesprek aan. Je ontvangt binnen twee
            werkdagen een reactie.
          </p>

          <dl className="mt-10 space-y-5 border-t border-border pt-8 text-sm">
            <div>
              <dt className="font-medium text-foreground">Praktijkadres</dt>
              <dd className="mt-1 text-muted-foreground">{PRACTICE_INFO.address}</dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">Telefoon & e-mail</dt>
              <dd className="mt-1 text-muted-foreground">{PRACTICE_INFO.phone}</dd>
              <dd className="text-muted-foreground">{PRACTICE_INFO.email}</dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">Spreekuurtijden</dt>
              <dd className="mt-1 text-muted-foreground">{PRACTICE_INFO.hours}</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-6">
          {submittedName ? (
            <div className="rounded-lg border border-border bg-card p-8">
              <CheckCircle2 className="h-8 w-8 text-primary" />
              <h2 className="mt-4 text-2xl font-normal text-card-foreground">
                Bedankt voor je aanvraag, {submittedName}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                {submitError ??
               "Je aanvraag werd goed ontvangen. Je ontvangt binnenkort een ontvangstbevestiging per e-mail. We nemen zo spoedig mogelijk contact met je op."}
              </p>
              <Button
                type="button"
                variant="outline"
                className="mt-6"
                onClick={() => setSubmittedName(null)}
              >
                Nieuwe aanvraag versturen
              </Button>
            </div>
          ) : (
            <form
              noValidate
              onSubmit={handleSubmit}
              className="space-y-5 rounded-lg border border-border bg-card p-6 sm:p-8"
            >
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-foreground">
                  Naam
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={values.name}
                  aria-invalid={Boolean(errors.name)}
                  onChange={(e) => setValues((prev) => ({ ...prev, name: e.target.value }))}
                  className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Je volledige naam"
                />
                {errors.name ? <p className="mt-1.5 text-xs text-destructive">{errors.name}</p> : null}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-foreground">
                    E-mailadres
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    aria-invalid={Boolean(errors.email)}
                    onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
                    className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="naam@voorbeeld.nl"
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs text-destructive">{errors.email}</p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-foreground">
                    Telefoonnummer (optioneel)
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={values.phone}
                    aria-invalid={Boolean(errors.phone)}
                    onChange={(e) => setValues((prev) => ({ ...prev, phone: e.target.value }))}
                    className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="06 12345678"
                  />
                  {errors.phone ? (
                    <p className="mt-1.5 text-xs text-destructive">{errors.phone}</p>
                  ) : null}
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-sm font-medium text-foreground">
                  Waar gaat je aanvraag over?
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={values.topic}
                  onChange={(e) => setValues((prev) => ({ ...prev, topic: e.target.value }))}
                  className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="Kennismakingsgesprek">Oriënterend kennismakingsgesprek</option>
                  <option value="Uitgebreide intake">Uitgebreide leefstijlintake</option>
                  <option value="Algemene vraag">Algemene vraag</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-foreground">
                  Korte toelichting
                </label>
                <p className="text-sm text-muted-foreground">
                    Let op: Vermeld hier uitsluitend een algemene vraag of praktische toelichting.
                    Vermeld geen specifieke medische informatie, diagnoses, medicatiegegevens of
                    andere gevoelige persoonsgegevens.
                 </p>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={values.message}
                  aria-invalid={Boolean(errors.message)}
                  onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
                  className="mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Vertel kort waar je aan wilt werken of wat je vraag is."
                />
                {errors.message ? (
                  <p className="mt-1.5 text-xs text-destructive">{errors.message}</p>
                ) : null}
              </div>
              {submitError && (
                <p className="text-sm text-destructive" role="alert">
                  {submitError}
                </p>
              )}
              <Button
                type="submit"
                size="lg"
                className="w-full sm:w-auto"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Bezig met verzenden..." : "Aanvraag versturen"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}