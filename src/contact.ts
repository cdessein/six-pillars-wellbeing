
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(30).optional().default(""),
  topic: z.enum([
    "Kennismakingsgesprek",
    "Uitgebreide intake",
    "Algemene vraag",
  ]),
  message: z.string().trim().min(10).max(2000),
});

type EmailPayload = {
  from: string;
  to: string[];
  reply_to: string;
  subject: string;
  text: string;
};

async function sendEmail(payload: EmailPayload): Promise<boolean> {
  const apiKey = process.env["RESEND_API_KEY"];

  if (!apiKey) {
    throw new Error("E-mailservice is niet geconfigureerd.");
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    console.error("Resend API error:", response.status);
    return false;
  }

  return true;
}

export const submitContactForm = createServerFn({
  method: "POST",
})
  .validator(contactSchema)
  .handler(async ({ data }) => {
    const practiceEmail = "dokterkaat@praktijksanitas.be";
    const sender = "Praktijk Sanitas <noreply@praktijksanitas.be>";

    // First: notify the practice.
    const notificationSent = await sendEmail({
      from: sender,
      to: [practiceEmail],
      reply_to: data.email,
      subject: `Nieuwe contactaanvraag: ${data.topic}`,
      text: [
        "Er is een nieuwe contactaanvraag via de website.",
        "",
        `Naam: ${data.name}`,
        `E-mail: ${data.email}`,
        `Telefoon: ${data.phone || "Niet opgegeven"}`,
        `Onderwerp: ${data.topic}`,
        `Korte toelichting: ${data.message}`,
      ].join("\n"),
    });

    if (!notificationSent) {
      throw new Error(
        "Je aanvraag kon momenteel niet worden verzonden. Probeer het later opnieuw.",
      );
    }

    // Second: confirmation to the applicant.
    const confirmationSent = await sendEmail({
      from: sender,
      to: [data.email],
      reply_to: practiceEmail,
      subject: "Ontvangstbevestiging - Praktijk Sanitas",
      text: [
        `Beste ${data.name},`,
        "",
        "Bedankt voor je contactaanvraag bij Praktijk Sanitas.",
        "",
        "We hebben je aanvraag goed ontvangen en nemen zo spoedig mogelijk contact met je op.",
        "",
        "Met vriendelijke groeten,",
        "Praktijk Sanitas",
      ].join("\n"),
    });

    return {
      success: true,
      confirmationSent,
    };
  });
