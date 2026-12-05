import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Loader from "@/components/Loader";
import Marquee from "@/components/Marquee";
import { Careers, Cta, Industries, Trust, Why } from "@/components/Sections";
import Services from "@/components/Services";
import Technology from "@/components/Technology";
import Workflow from "@/components/Workflow";

export default function Home() {
  return (
    <>
      <Loader />
      <a href="#main" className="skip">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Industries />
        <Workflow />
        <Technology />
        <Why />
        <Trust />
        <Cta />
        <Contact />
        <Careers />
      </main>
      <Footer />
    </>
  );
}
