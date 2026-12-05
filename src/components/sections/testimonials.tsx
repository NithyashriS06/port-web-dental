import { Quotes } from "@phosphor-icons/react/dist/ssr";
import { testimonials } from "@/lib/content";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function Testimonials() {
  return (
    <section id="reviews" className="section-pad bg-ivory-soft">
      <div className="container-shell">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Patient feedback"
              title="What a patient first experience could feel like."
              description="The quotes below are sample feedback for this demonstration. They are not real patient testimonials."
            />
            <p className="caption-2 max-w-sm rounded-2xl border border-navy/10 bg-white px-4 py-3 text-muted">
              <span className="font-medium text-navy">Sample feedback.</span> Names and quotes are illustrative placeholders.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.06}>
              <figure className="card-surface flex h-full flex-col p-8">
                <Quotes size={32} weight="regular" className="text-gold-deep" aria-hidden="true" />
                <blockquote className="body-5 mt-6 flex-1 text-navy">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-8 border-t border-navy/10 pt-5">
                  <p className="title-4 text-navy">{item.name}</p>
                  <p className="caption-2 mt-1 text-muted">{item.context}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
