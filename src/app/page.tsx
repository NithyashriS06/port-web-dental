import { Hero } from "@/components/sections/hero";
import { TaglineReveal } from "@/components/sections/tagline-reveal";
import { About } from "@/components/sections/about";
import { Treatments } from "@/components/sections/treatments";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { Dentists } from "@/components/sections/dentists";
import { PatientJourney } from "@/components/sections/patient-journey";
import { Testimonials } from "@/components/sections/testimonials";
import { Gallery } from "@/components/sections/gallery";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <main id="main-content" className="flex-1">
      <Hero />
      <TaglineReveal />
      <About />
      <Treatments />
      <WhyChooseUs />
      <Dentists />
      <PatientJourney />
      <Testimonials />
      <Gallery />
      <Faq />
      <Contact />
    </main>
  );
}
