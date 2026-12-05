import Image from "next/image";
import { dentists } from "@/lib/content";
import { images } from "@/lib/images";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function Dentists() {
  return (
    <section id="dentists" className="section-pad bg-lavender-soft">
      <div className="container-shell">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Our dentists"
              title="A team that puts people before procedures."
              description="Meet the people behind Lumen Dental Studio. These profiles are demonstration content and can be replaced with your clinic's real team details."
            />
            <p className="caption-2 max-w-sm rounded-2xl border border-ink/10 bg-white px-4 py-3 text-muted">
              <span className="font-medium text-ink">Demo profiles.</span> Names, photos and bios are illustrative placeholders.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {dentists.map((dentist, index) => {
            const image = images[dentist.imageKey];
            return (
              <Reveal key={dentist.name} delay={index * 0.06}>
                <article className="card-surface overflow-hidden">
                  <div className="relative aspect-[4/5] overflow-hidden bg-ink/5">
                    <Image
                      src={image.src}
                      alt={`${image.alt}. ${dentist.name} demo profile.`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute top-4 left-4 rounded-full bg-lavender-soft/95 px-3 py-2">
                      <p className="caption-4 text-ink">Demo profile</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="caption-3 text-peach-deep">{dentist.focus}</p>
                    <h3 className="title-1 mt-3 text-ink">{dentist.name}</h3>
                    <p className="caption-2 mt-2 text-muted">
                      Professional designation and qualifications to be confirmed.
                    </p>
                    <p className="body-6 mt-4 text-muted">{dentist.intro}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
