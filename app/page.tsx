import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Destinations from "./sections/Destinations";
import Footer from "./components/Footer";
import Stats from "./sections/Stats";
import Banner from "./components/Banner";
import ExploreSection from "./sections/ExploreSection";
import Testimonials from "./components/Testimonials";
import Events from "./sections/events/Events";
import WhatsNew from "./sections/whats-new/WhatsNew";
import PlanTripSection from "./sections/plan-trip/PlanTripSection";
export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <Destinations />
      <WhatsNew />
      <ExploreSection />
      <PlanTripSection />
      <Events />
      <Testimonials />
      <Banner />
      <Footer flush />
    </main>
  );
}
