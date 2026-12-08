import { describe, expect, it } from "vitest";

import {
  CARE_TRACKS,
  CONTACT_TOPICS,
  FOLLOW_UP_CONSULTATION,
  INTRO_CONSULTATION,
} from "@/data/lifestyle-content";

describe("contactformulier onderwerpen", () => {
  it("toont vijf keuzes in de afgesproken volgorde", () => {
    expect([...CONTACT_TOPICS]).toEqual([
      "Algemene vraag",
      "Een oriënterende kennismaking",
      "Het preventief traject",
      "Het uitgebreide begeleidingstraject",
      "De vervolgraadpleging",
    ]);
  });

  it("gebruikt exact de namen van de vormen van begeleiding op Aanpak", () => {
    const titles = [
      INTRO_CONSULTATION.title,
      ...CARE_TRACKS.map((t) => t.title),
      FOLLOW_UP_CONSULTATION.title,
    ];
    expect(CONTACT_TOPICS.slice(1)).toEqual(titles);
  });
});
