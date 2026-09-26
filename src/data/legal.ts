// Angaben zum tatsächlichen Betreiber der Website (Impressumspflicht nach § 5 DDG,
// Verantwortlicher nach Art. 4 Nr. 7 DSGVO). Hier stehen echte Daten — nicht die
// fiktiven Angaben des Barbershops. `npm run deploy` bricht ab, solange noch
// Platzhalter in eckigen Klammern enthalten sind (scripts/check-legal.mjs).
export const LEGAL = {
  name: "[Vor- und Nachname]",
  street: "[Straße und Hausnummer]",
  city: "[PLZ und Ort]",
  email: "[E-Mail-Adresse]",
  updated: "September 2026",
} as const;
