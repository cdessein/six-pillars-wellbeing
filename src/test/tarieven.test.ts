import { describe, expect, it } from "vitest";

import { TARIFF_TRACKS } from "@/data/lifestyle-content";

describe("Tarieven", () => {
  it("behoudt de bedragen, totalen en facultatieve derde raadpleging van het preventieve traject", () => {
    const track = TARIFF_TRACKS.find((item) => item.id === "preventief");

    expect(track?.consultations).toEqual([
      { label: "Eerste raadpleging", amount: 30 },
      { label: "Tweede raadpleging", amount: 50 },
      { label: "Derde raadpleging", amount: 50, optional: true },
    ]);
    expect(track?.totals).toEqual([
      { consultations: 2, amount: 80 },
      { consultations: 3, amount: 130 },
    ]);
  });

  it("behoudt de bedragen, totalen en facultatieve derde raadpleging van het uitgebreide begeleidingstraject", () => {
    const track = TARIFF_TRACKS.find((item) => item.id === "uitgebreid");

    expect(track?.consultations).toEqual([
      { label: "Eerste raadpleging", amount: 75 },
      { label: "Tweede raadpleging", amount: 75 },
      { label: "Derde raadpleging", amount: 75, optional: true },
    ]);
    expect(track?.totals).toEqual([
      { consultations: 2, amount: 150 },
      { consultations: 3, amount: 225 },
    ]);
  });
});
