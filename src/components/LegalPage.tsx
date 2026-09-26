import { LEGAL } from "../data/legal";

function Address() {
  return (
    <p>
      {LEGAL.name}
      <br />
      {LEGAL.street}
      <br />
      {LEGAL.city}
      <br />
      E-Mail: <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>
    </p>
  );
}

function Impressum() {
  return (
    <>
      <h1>Impressum</h1>

      <h2>Angaben gemäß § 5 DDG</h2>
      <Address />

      <h2>Hinweis zum Inhalt</h2>
      <p>
        Diese Website ist ein Portfolio-Beispiel. Der Barbershop „KLINGE &amp; EISEN“, sein Team,
        die Preise, Bewertungen und Kontaktangaben sind frei erfunden. Es werden keine
        Dienstleistungen angeboten und keine Termine vergeben.
      </p>

      <h2>Haftung für Links</h2>
      <p>
        Für Inhalte externer Websites, auf die verlinkt wird, sind ausschließlich deren Betreiber
        verantwortlich. Bei Bekanntwerden von Rechtsverletzungen werden entsprechende Links
        umgehend entfernt.
      </p>
    </>
  );
}

function Datenschutz() {
  return (
    <>
      <h1>Datenschutzerklärung</h1>

      <h2>1. Verantwortlicher</h2>
      <Address />

      <h2>2. Hosting durch Cloudflare</h2>
      <p>
        Diese Website wird über Cloudflare Workers ausgeliefert. Anbieter ist die Cloudflare, Inc.,
        101 Townsend St., San Francisco, CA 94107, USA. Beim Aufruf der Seite verarbeitet
        Cloudflare technisch notwendige Verbindungsdaten: IP-Adresse, Datum und Uhrzeit des
        Abrufs, aufgerufene Adresse, Referrer sowie Browser- und Betriebssystemangaben.
        Außerdem kann Ihr Browser Fehlerberichte zu fehlgeschlagenen Verbindungen an Cloudflare
        senden (Network Error Logging).
      </p>
      <p>
        Die Verarbeitung dient der Auslieferung der Website sowie der Abwehr von Angriffen und
        erfolgt auf Grundlage unseres berechtigten Interesses an einem sicheren und stabilen
        Betrieb (Art. 6 Abs. 1 lit. f DSGVO). Mit Cloudflare besteht ein Vertrag zur
        Auftragsverarbeitung nach Art. 28 DSGVO. Eine Übermittlung in die USA ist möglich;
        Cloudflare ist nach dem EU-US Data Privacy Framework zertifiziert
        (Angemessenheitsbeschluss nach Art. 45 DSGVO). Cloudflare speichert diese Daten nur so
        lange, wie es für Betrieb und Sicherheit erforderlich ist.
      </p>

      <h2>3. Keine Cookies, kein Tracking</h2>
      <p>
        Diese Website setzt keine Cookies, speichert nichts in Ihrem Browser und verwendet keine
        Analyse- oder Werbedienste. Schriftarten werden vom eigenen Server geladen; es werden
        keine Inhalte von Drittanbietern wie Google Fonts eingebunden.
      </p>

      <h2>4. Buchungsformular (Demo)</h2>
      <p>
        Das Terminformular ist eine reine Demonstration. Ihre Eingaben werden ausschließlich in
        Ihrem Browser geprüft, nicht an einen Server übermittelt und nicht gespeichert.
      </p>

      <h2>5. Ihre Rechte</h2>
      <p>
        Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung
        (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) sowie
        das Recht, der Verarbeitung aus Gründen, die sich aus Ihrer besonderen Situation ergeben,
        zu widersprechen (Art. 21). Wenden Sie sich dazu an die oben genannte E-Mail-Adresse.
        Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77
        DSGVO).
      </p>

      <p className="legal__updated">Stand: {LEGAL.updated}</p>
    </>
  );
}

export function LegalPage({ page }: { page: "impressum" | "datenschutz" }) {
  return (
    <main className="legal container">
      <a href="/" className="legal__back">
        ← Zur Startseite
      </a>
      {page === "impressum" ? <Impressum /> : <Datenschutz />}
    </main>
  );
}
