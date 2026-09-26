import { Booking } from "./components/Booking";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { LegalPage } from "./components/LegalPage";
import { PortfolioNotice } from "./components/PortfolioNotice";
import { Services } from "./components/Services";
import { Team } from "./components/Team";

const LEGAL_PAGES = {
  "/impressum": "impressum",
  "/datenschutz": "datenschutz",
} as const;

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "");
  const legalPage = LEGAL_PAGES[path as keyof typeof LEGAL_PAGES];

  return (
    <>
      <PortfolioNotice />
      <Header />
      {legalPage ? (
        <LegalPage page={legalPage} />
      ) : (
        <main>
          <Hero />
          <Services />
          <Team />
          <Booking />
        </main>
      )}
      <Footer />
    </>
  );
}
