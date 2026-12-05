"use client";

import { useState } from "react";
import { Plus } from "@phosphor-icons/react";
import { faqs } from "@/lib/content";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="faq" className="section-pad bg-ivory-soft">
      <div className="container-shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <div>
            <SectionHeading
              eyebrow="Frequently asked questions"
              title="Answers to help you feel ready for your visit."
              description="A few common questions patients ask before booking. If you do not see your question here, send us an enquiry and we will be happy to help."
            />
            <p className="caption-2 mt-8 max-w-sm text-muted">
              Clinic policies can vary. Insurance, pricing and emergency availability should be confirmed directly with the clinic.
            </p>
          </div>
        </Reveal>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;
            return (
              <Reveal key={faq.question} delay={index * 0.03}>
                <div className="rounded-2xl border border-navy/10 bg-white">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                      className="flex w-full items-start justify-between gap-6 px-6 py-5 text-left"
                    >
                      <span className="title-3 text-navy">{faq.question}</span>
                      <span
                        className={cn(
                          "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border border-navy/10 text-navy transition-transform duration-300 ease-premium",
                          isOpen && "rotate-45",
                        )}
                        aria-hidden="true"
                      >
                        <Plus size={16} weight="regular" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-500 ease-premium",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="body-6 px-6 pb-6 text-muted">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
