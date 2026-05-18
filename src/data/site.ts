export const SITE = {
  brand: "KLINGE",
  brandAccent: "EISEN",
  tagline: "Barbershop · Berlin",
  since: "seit 2018",

  portfolio: {
    banner:
      "Portfolio-Beispiel · Kein reales Unternehmen · Alle Angaben sind fiktiv und dienen ausschließlich der Demonstration meiner Arbeit.",
    footer:
      "Diese Website ist ein kreatives Portfolio-Beispiel. Es handelt sich um kein reelles Unternehmen. Markenname, Team, Preise und Kontaktdaten sind frei erfunden.",
    bookingNote:
      "Die Buchungsfunktion ist eine Demo — es werden keine Daten an einen Server übermittelt.",
  },

  nav: {
    services: "Leistungen",
    team: "Team",
    book: "Termin buchen",
  },

  hero: {
    title: ["Klassik", "ohne Kompromisse"],
    lead:
      "Herrenhaarschnitt, Bart und Pflege im Stil der alten Schule. Drei Meister — ein Qualitätsstandard.",
    ctaPrimary: "Online Termin buchen",
    ctaSecondary: "Preise ansehen",
    stats: [
      { value: "4,9", label: "Bewertung" },
      { value: "12k+", label: "Besuche" },
      { value: "45 Min.", label: "Ø Termin" },
    ],
  },

  services: {
    eyebrow: "Preise",
    title: "Leistungen & Preise",
    sub: "Festpreise inkl. Beratung. Zahlung vor Ort — EC-Karte oder bar.",
    items: [
      {
        id: "haircut",
        name: "Herrenhaarschnitt",
        price: "42 €",
        desc: "Beratung, Waschen, Schnitt mit Maschine und Schere, Styling.",
        duration: "ca. 45 Min.",
        featured: false,
      },
      {
        id: "combo",
        name: "Haarschnitt + Bart",
        price: "62 €",
        desc: "Komplett: Schnitt, Bartkontur, Nassrasur mit Rasiermesser, Bartöl.",
        duration: "ca. 75 Min.",
        featured: true,
        badge: "Beliebt",
      },
      {
        id: "beard",
        name: "Bartpflege",
        price: "28 €",
        desc: "Formen, Hot Towel, Rasur, Hautpflege.",
        duration: "ca. 30 Min.",
        featured: false,
      },
      {
        id: "kids",
        name: "Kinder (bis 12)",
        price: "32 €",
        desc: "Sorgfältiger Schnitt in ruhiger Atmosphäre für junge Gäste.",
        duration: "ca. 35 Min.",
        featured: false,
      },
      {
        id: "grey",
        name: "Graukaschierung",
        price: "18 €",
        desc: "Natürlicher Farbton ohne harten Übergang — Zusatz zur Schere.",
        duration: "+20 Min.",
        featured: false,
      },
      {
        id: "royal",
        name: "Royal Treatment",
        price: "85 €",
        desc: "Schnitt, Bart, Peeling, Maske, Kopfmassage, Getränk.",
        duration: "ca. 90 Min.",
        featured: false,
      },
    ],
  },

  team: {
    eyebrow: "Meister",
    title: "Unser Team",
    sub: "Wählen Sie Ihren Barbier bei der Buchung — oder überlassen Sie uns die Auswahl.",
    members: [
      {
        initials: "AK",
        hue: 32,
        name: "Alexander Kohler",
        role: "Senior-Barbier · 9 Jahre",
        bio: "Klassische Fades, Bart, Arbeit mit dichtem Haar.",
        tags: ["Fade", "Bart", "Klassik"],
      },
      {
        initials: "MB",
        hue: 18,
        name: "Max Brenner",
        role: "Barbier · 5 Jahre",
        bio: "Texturen, Crop, moderne Formen ohne Übertreibung.",
        tags: ["Crop", "Textur", "Modern"],
      },
      {
        initials: "FW",
        hue: 45,
        name: "Florian Weiß",
        role: "Barbier · 7 Jahre",
        bio: "Rasiermesser, Hot Towel, perfekte Konturen und Pflege.",
        tags: ["Rasur", "Pflege", "Details"],
      },
    ],
  },

  booking: {
    eyebrow: "Online-Termin",
    title: "Wählen Sie Ihre Zeit",
    sub: "Füllen Sie das Formular aus — in einer echten Umsetzung würde die Bestätigung per E-Mail oder SMS erfolgen.",
    perks: [
      "Kostenlose Stornierung bis 3 Stunden vorher",
      "Erinnerung am Vortag",
      "Torstraße 14, 10119 Berlin · U-Bahn Rosenthaler Platz",
    ],
    hours: "Mo–Sa 10:00–20:00, So 11:00–18:00",
    form: {
      name: "Name",
      namePlaceholder: "Wie dürfen wir Sie ansprechen?",
      phone: "Telefon",
      phonePlaceholder: "+49 151 0000000",
      service: "Leistung",
      servicePlaceholder: "Leistung wählen",
      barber: "Barbier",
      barberPlaceholder: "Beliebig verfügbar",
      date: "Datum",
      dateDay: "Tag",
      dateMonth: "Monat",
      dateYear: "Jahr",
      dateChoose: "Bitte wählen",
      time: "Uhrzeit",
      timePlaceholder: "Zeitfenster wählen",
      comment: "Anmerkung",
      commentOptional: "(optional)",
      commentPlaceholder: "Wünsche zum Schnitt",
      submit: "Anfrage senden",
      consent:
        "Mit dem Absenden stimmen Sie der Verarbeitung personenbezogener Daten zu (Demo — keine Übermittlung).",
    },
    slots: ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30", "19:00"],
    barbers: [
      { id: "alexander", name: "Alexander Kohler" },
      { id: "max", name: "Max Brenner" },
      { id: "florian", name: "Florian Weiß" },
    ],
    toastSuccess: (name: string) =>
      `Vielen Dank, ${name}! Ihre Demo-Anfrage wurde angenommen.`,
    toastError: "Bitte füllen Sie alle Pflichtfelder aus.",
  },

  footer: {
    phone: "+49 30 123 45 67",
    phoneHref: "tel:+49301234567",
    telegram: "Telegram",
    telegramHref: "https://t.me/",
    copyright: "© 2026 KLINGE & EISEN (fiktiv)",
  },
} as const;
