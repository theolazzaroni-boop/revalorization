import Nav from "@/components/voxa/Nav";
import Hero from "@/components/voxa/Hero";
import HowItWorks from "@/components/voxa/HowItWorks";
import Calculator from "@/components/voxa/Calculator";
import Testimonials from "@/components/voxa/Testimonials";
import Pricing from "@/components/voxa/Pricing";
import ContactForm from "@/components/voxa/ContactForm";
import FAQ from "@/components/voxa/FAQ";
import Footer from "@/components/voxa/Footer";

export default function VoxaPage() {
  return (
    <div
      className="min-h-screen bg-white"
      style={{ fontFamily: "Inter, system-ui, -apple-system, sans-serif" }}
    >
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <Calculator />
        <Testimonials />
        <Pricing />
        <ContactForm />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
