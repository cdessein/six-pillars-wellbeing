/**
 * Enige bron voor alle tariefbedragen van Praktijk Sanitas.
 *
 * Pas hier een bedrag aan; de getoonde totalen worden berekend uit de losse
 * raadplegingen en hoeven nooit handmatig te worden bijgewerkt.
 */

export interface TariffConsultation {
  label: string;
  amount: number;
  optional?: boolean;
}

export interface TariffTotal {
  consultations: number;
  amount: number;
}

export interface TariffTrack {
  id: string;
  title: string;
  description: string;
  consultations: TariffConsultation[];
  totals: TariffTotal[];
}

interface TariffTrackConfig {
  id: string;
  title: string;
  description: string;
  consultations: TariffConsultation[];
}

/**
 * Totaalbedrag bij een aantal opeenvolgende raadplegingen, tellend vanaf de
 * eerste. Een facultatieve raadpleging telt mee zodra ze binnen het aantal valt.
 */
export function calculateTariffTotal(consultations: TariffConsultation[], count: number): number {
  return consultations.slice(0, count).reduce((sum, consultation) => sum + consultation.amount, 0);
}

/**
 * Totalen zoals die op de pagina verschijnen: vanaf twee raadplegingen tot en
 * met het volledige aantal van het traject. De bedragen volgen altijd uit de
 * losse prijzen.
 */
export function calculateTariffTotals(consultations: TariffConsultation[]): TariffTotal[] {
  const totals: TariffTotal[] = [];

  for (let count = 2; count <= consultations.length; count += 1) {
    totals.push({ consultations: count, amount: calculateTariffTotal(consultations, count) });
  }

  return totals;
}

const TARIFF_TRACK_CONFIG: TariffTrackConfig[] = [
  {
    id: "preventief",
    title: "Preventief traject",
    description: "Een eerste kennismaking en gerichte begeleiding.",
    consultations: [
      { label: "Eerste raadpleging", amount: 30 },
      { label: "Tweede raadpleging", amount: 50 },
      { label: "Derde raadpleging", amount: 50, optional: true },
    ],
  },
  {
    id: "uitgebreid",
    title: "Uitgebreid begeleidingstraject",
    description: "Meer ruimte voor persoonlijke begeleiding en opvolging.",
    consultations: [
      { label: "Eerste raadpleging", amount: 75 },
      { label: "Tweede raadpleging", amount: 75 },
      { label: "Derde raadpleging", amount: 75, optional: true },
    ],
  },
];

export const TARIFF_TRACKS: TariffTrack[] = TARIFF_TRACK_CONFIG.map((track) => ({
  ...track,
  totals: calculateTariffTotals(track.consultations),
}));
