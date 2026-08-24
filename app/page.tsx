import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TickerSection from "@/components/TickerSection";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Featured from "@/components/Featured";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TickerSection />
        <Services />
        <WhyUs />
        <Featured />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
