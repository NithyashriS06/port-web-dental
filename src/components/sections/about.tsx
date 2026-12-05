import Image from "next/image";
import { Heart, ShieldCheck, Sparkle } from "@phosphor-icons/react/dist/ssr";
import { images } from "@/lib/images";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";

const strengths = [
  {
    icon: Heart,
    title: "Comfort comes first",
    text: "Appointments are paced with care so you feel heard, settled and never rushed.",
  },
  {
    icon: Sparkle,
    title: "Clear explanations",
    text: "We explain findings and options in plain language before any treatment begins.",
  },
  {
    icon: ShieldCheck,
    title: "Prevention minded care",
    text: "Regular checkups and practical guidance help protect your smile over time.",
  },
];

export function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container-shell grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-ink/10 bg-white p-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem]">
              <Image
                src={images.about.src}
                alt={images.about.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="absolute right-8 bottom-8 left-8 rounded-2xl bg-ink/88 p-5 text-lavender backdrop-blur">
              <p className="caption-3 text-peach">Our philosophy</p>
              <p className="body-5 mt-2 text-lavender/85">
                Good dentistry is not only about treatment. It is about trust, comfort and clarity.
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <SectionHeading
              eyebrow="About the clinic"
              title="A dental studio designed around how patients want to feel."
              description="Lumen Dental Studio is a demonstration concept for a modern practice where every visit feels calm, considered and easy to understand. From the first enquiry to follow up care, we focus on the details that make dental visits less stressful."
            />
          </Reveal>
          <div className="mt-10 space-y-6">
            {strengths.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <div className="flex gap-4 border-t border-ink/10 pt-6">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-ink/[0.04] text-ink">
                    <item.icon size={22} weight="regular" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="title-2 text-ink">{item.title}</h3>
                    <p className="body-6 mt-2 max-w-[520px] text-muted">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <div className="mt-10">
              <Button href="#treatments" variant="secondary">
                Explore our treatments
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
