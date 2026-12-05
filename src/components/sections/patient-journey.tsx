import { CalendarCheck, ChatCircleDots, ClipboardText } from "@phosphor-icons/react/dist/ssr";
import { journeySteps } from "@/lib/content";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const icons = [CalendarCheck, ChatCircleDots, ClipboardText];

export function PatientJourney() {
  return (
    <section id="journey" className="section-pad bg-powder-soft">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow="The patient journey"
            title="A simple path from first enquiry to a clear plan."
            description="Knowing what to expect can make a dental visit feel much easier. Here is how a typical appointment journey works."
            align="center"
            className="mx-auto"
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {journeySteps.map((step, index) => {
            const Icon = icons[index] ?? CalendarCheck;
            return (
              <Reveal key={step.title} delay={index * 0.08}>
                <div className="card-surface h-full p-8">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-ink text-peach">
                      <Icon size={22} weight="regular" aria-hidden="true" />
                    </div>
                    <p className="caption-3 text-peach-deep">Step 0{index + 1}</p>
                  </div>
                  <h3 className="title-1 mt-8 text-ink">{step.title}</h3>
                  <p className="body-6 mt-3 text-muted">{step.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
