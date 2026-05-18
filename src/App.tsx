import { Booking } from "./components/Booking";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { PortfolioNotice } from "./components/PortfolioNotice";
import { Services } from "./components/Services";
import { Team } from "./components/Team";

export default function App() {
  return (
    <>
      <PortfolioNotice />
      <Header />
      <main>
        <Hero />
        <Services />
        <Team />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
