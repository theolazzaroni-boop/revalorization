import Nav from "@/components/voxa-en/Nav";
import Hero from "@/components/voxa-en/Hero";
import HowItWorks from "@/components/voxa-en/HowItWorks";
import Calculator from "@/components/voxa-en/Calculator";
import Testimonials from "@/components/voxa-en/Testimonials";
import Pricing from "@/components/voxa-en/Pricing";
import FAQ from "@/components/voxa-en/FAQ";
import ContactForm from "@/components/voxa-en/ContactForm";
import Footer from "@/components/voxa-en/Footer";

export default function VoxaEnPage() {
  return (
    <>
      <Nav />
      <Hero />
      <HowItWorks />
      <Calculator />
      <Testimonials />
      <Pricing />
      <FAQ />
      <ContactForm />
      <Footer />
    </>
  );
}
