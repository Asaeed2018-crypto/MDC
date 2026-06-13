import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Results from "@/components/sections/Results";
import WhyUs from "@/components/sections/WhyUs";
import Testimonials from "@/components/sections/Testimonials";
import About from "@/components/sections/About";
import ConsultationForm from "@/components/sections/ConsultationForm";
import FAQ from "@/components/sections/FAQ";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <TrustBar />
        <Services />
        <Process />
        <Results />
        <WhyUs />
        <Testimonials />
        <About />
        <ConsultationForm />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
