import { describe, expect, it } from "vitest";

import {
  TARIFF_TRACKS,
  calculateTariffTotal,
  calculateTariffTotals,
  type TariffConsultation,
} from "@/config/pricing";

function consultation(label: string, amount: number, optional?: boolean): TariffConsultation {
  return optional === undefined ? { label, amount } : { label, amount, optional };
}

describe("Tarieven", () => {
  it("behoudt de bedragen en totalen van het preventieve traject", () => {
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

  it("behoudt de bedragen en totalen van het uitgebreide begeleidingstraject", () => {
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

  it("bereikt elk getoond totaal door de losse raadplegingen op te tellen", () => {
    for (const track of TARIFF_TRACKS) {
      expect(track.totals.length).toBeGreaterThan(0);

      for (const total of track.totals) {
        const sumOfParts = track.consultations
          .slice(0, total.consultations)
          .reduce((sum, consultation) => sum + consultation.amount, 0);

        expect(total.amount).toBe(sumOfParts);
      }
    }
  });

  it("telt alleen de eerste raadplegingen van het gevraagde aantal", () => {
    const consultations = [
      consultation("Eerste raadpleging", 30),
      consultation("Tweede raadpleging", 50),
      consultation("Derde raadpleging", 50, true),
    ];

    expect(calculateTariffTotal(consultations, 2)).toBe(80);
    expect(calculateTariffTotal(consultations, 3)).toBe(130);
    expect(calculateTariffTotal(consultations, 1)).toBe(30);
    expect(calculateTariffTotal(consultations, 0)).toBe(0);
  });

  it("toont totalen vanaf twee raadplegingen tot het volledige aantal", () => {
    expect(
      calculateTariffTotals([consultation("Eerste raadpleging", 75), consultation("Tweede", 75)]),
    ).toEqual([{ consultations: 2, amount: 150 }]);

    expect(calculateTariffTotals([consultation("Eerste raadpleging", 75)])).toEqual([]);
  });
});
