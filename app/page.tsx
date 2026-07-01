import Hero from "@/components/home/Hero";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Services from "@/components/home/Services";
import Industries from "@/components/home/Industries";
import Portfolio from "@/components/home/Portfolio";
import Products from "@/components/home/Products";
import Process from "@/components/home/Process";
import TechStack from "@/components/home/TechStack";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";
import CTA from "@/components/home/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <Services />
      <Industries />
      <Portfolio />
      <Products />
      <Process />
      <TechStack />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}