/**
 * Zentrale Firmendaten – hier anpassen, wenn sich etwas ändert.
 * Felder mit `null` werden auf der Website automatisch ausgeblendet.
 */
export const site = {
  name: "hed-it",
  brand: "hed-it",
  owner: "Joel Hediger",
  url: "https://hed-it.ch",
  domain: "hed-it.ch",
  email: "info@hed-it.ch",
  /** Aus der bisherigen hed-it.ch-Offerte übernommen. */
  phone: "+41 41 562 34 16" as string | null,
  address: {
    street: "Kesslergasse 6" as string | null,
    zip: "5707",
    city: "Seengen",
    canton: "AG",
    cantonName: "Aargau",
    country: "CH",
  },
  /** Einzelunternehmen ohne Handelsregistereintrag: leer lassen. */
  uid: null as string | null,
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kesslergasse%206%2C%205707%20Seengen%2C%20Schweiz",
  /**
   * Optional: Endpunkt für das Kontaktformular (z. B. Formspree).
   * Ohne Endpunkt sendet das Formular an die bestehende hed-it-Schnittstelle
   * (/api/public/inquiry) bzw. öffnet als Rückfall eine vorausgefüllte E-Mail.
   */
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",
  /**
   * Online-Terminbuchung (z. B. "https://cal.com/hed-it/erstgespraech").
   * Leer = Button «Termin per E-Mail vorschlagen».
   */
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? "",
  /** Status im Footer & auf der Kontaktseite: «Verfügbar für neue Projekte» */
  availableForProjects: true,
  /** Optionaler Google-API-Schlüssel für den Website-Check (höheres Kontingent) */
  pageSpeedKey: process.env.NEXT_PUBLIC_PSI_KEY ?? "",
};
