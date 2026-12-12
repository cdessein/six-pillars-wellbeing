import { describe, expect, it } from "vitest";

import { FAQS } from "@/data/lifestyle-content";

describe("Veelgestelde vragen", () => {
  it("toont de zes vragen in de afgesproken volgorde", () => {
    expect(FAQS.map((faq) => faq.question)).toEqual([
      "Wat is het verschil tussen integratieve geneeskunde en reguliere zorg?",
      "Heb ik een verwijzing van de huisarts nodig?",
      "Voor welke klachten of doelen is integratieve geneeskunde bedoeld?",
      "Waarvoor kan ik niet bij jou terecht?",
      "Wat is de rol van voedingssupplementen?",
      "Kan ik ook online een raadpleging volgen?",
    ]);
  });

  it("heeft bij elke vraag een antwoord met minstens één alinea", () => {
    for (const faq of FAQS) {
      expect(faq.answer.length).toBeGreaterThan(0);
      expect(faq.answer.every((paragraph) => paragraph.trim().length > 0)).toBe(true);
    }
  });
});
