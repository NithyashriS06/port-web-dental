import Image from "next/image";
import {
  ChatCircleText,
  Clock,
  HouseLine,
  Path,
  ShieldCheck,
  Users,
} from "@phosphor-icons/react/dist/ssr";
import { images } from "@/lib/images";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const reasons = [
  {
    icon: ChatCircleText,
    title: "Patient first consultations",
    text: "We begin by listening, then explain findings and options before any treatment decision.",
  },
  {
    icon: HouseLine,
    title: "A welcoming environment",
    text: "The clinic experience is designed to feel calm and comfortable from arrival to aftercare.",
  },
  {
    icon: ShieldCheck,
    title: "Modern treatment facilities",
    text: "A clean, well equipped setting supports careful, up to date dental care.",
  },
  {
    icon: Path,
    title: "Clear treatment plans",
    text: "You leave with practical next steps, expected timelines and space to ask questions.",
  },
  {
    icon: Clock,
    title: "Convenient appointment enquiries",
    text: "Reach the clinic by enquiry form or WhatsApp and receive a follow up to confirm a suitable time.",
  },
  {
    icon: Users,
    title: "Care for every age",
    text: "From children's visits to adult restorative care, the clinic supports the whole household.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-pad" aria-labelledby="why-choose-heading">
      <div className="container-shell grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
        <div>
          <Reveal>
            <SectionHeading
              eyebrow="Why choose Lumen"
              title="A dental visit should feel reassuring, not rushed."
              description="We focus on the details patients value most: clear communication, a calm setting, and care that is planned around real life."
            />
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {reasons.map((reason, index) => (
              <Reveal key={reason.title} delay={index * 0.04}>
                <div className="border-t border-ink/10 pt-5">
                  <reason.icon size={24} weight="regular" className="text-peach-deep" aria-hidden="true" />
                  <h3 className="title-3 mt-4 text-ink">{reason.title}</h3>
                  <p className="body-6 mt-2 text-muted">{reason.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1} className="lg:sticky lg:top-28">
          <div className="relative overflow-hidden rounded-[2rem] border border-ink/10 bg-white p-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem]">
              <Image
                src={images.why.src}
                alt={images.why.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 44vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-8 left-8 rounded-2xl bg-lavender-soft/94 p-5 shadow-sm backdrop-blur">
              <p className="title-4 text-ink">Built around patient comfort</p>
              <p className="caption-2 mt-2 max-w-[260px] text-muted">
                A thoughtful environment makes it easier to ask questions and feel confident about care.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
