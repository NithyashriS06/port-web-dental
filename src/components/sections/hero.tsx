import Image from "next/image";
import { ArrowRight, CheckCircle, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { site, getWhatsAppLink } from "@/lib/config";
import { images } from "@/lib/images";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function Hero() {
  const whatsapp = getWhatsAppLink();

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 md:pt-40 lg:pb-24">
      <div className="container-shell grid items-end gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="max-w-[680px]">
          <Reveal>
            <p className="eyebrow">{site.heroEyebrow}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="heading-1 hero-gradient mt-6 max-w-[680px]">
              {site.heroHeadlineLines[0]}
              <br />
              {site.heroHeadlineLines[1]}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="body-3 mt-6 max-w-[680px] text-muted">
              {site.heroDescription}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="#contact">
                Book an appointment
                <ArrowRight size={18} weight="regular" aria-hidden="true" />
              </Button>
              <Button href="#treatments" variant="secondary">
                Explore treatments
              </Button>
              {whatsapp ? (
                <Button href={whatsapp} variant="ghost" external className="px-2">
                  <WhatsappLogo size={18} weight="regular" aria-hidden="true" />
                  Message on WhatsApp
                </Button>
              ) : null}
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-navy/10 pt-6">
              {[
                "Six treatment areas",
                "Form or WhatsApp enquiries",
                "Demo clinic concept",
              ].map((item) => (
                <p key={item} className="caption-1 flex items-center gap-2 text-muted">
                  <CheckCircle size={16} weight="regular" className="text-gold-deep" aria-hidden="true" />
                  {item}
                </p>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="relative">
          <div className="relative overflow-hidden rounded-[2rem] border border-navy/10 bg-white p-3 shadow-[0_20px_60px_rgba(16,36,58,0.10)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-navy/5">
              <Image
                src={images.hero.src}
                alt={images.hero.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-8 left-8 max-w-[260px] rounded-2xl border border-white/70 bg-ivory-soft/92 p-4 shadow-sm backdrop-blur">
              <p className="caption-3 text-gold-deep">A welcoming first visit</p>
              <p className="body-6 mt-2 text-navy">
                {site.heroCaption}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
