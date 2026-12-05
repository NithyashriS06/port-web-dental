"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, CaretDown, CheckCircle } from "@phosphor-icons/react";
import { treatments } from "@/lib/content";
import { images } from "@/lib/images";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function Treatments() {
  const [openSlug, setOpenSlug] = useState<string | null>(treatments[0]?.slug ?? null);

  return (
    <section id="treatments" className="section-pad bg-ivory-soft">
      <div className="container-shell">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Dental treatments"
              title="Care for every stage of your smile."
              description="Explore the treatments we offer, from routine checkups to more considered care. Every plan starts with a conversation and a clear explanation."
            />
            <p className="caption-2 max-w-sm text-muted lg:text-right">
              Treatment availability and suitability are confirmed during consultation. This demo lists common services for illustration.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {treatments.map((treatment, index) => {
            const image = images[treatment.imageKey];
            const isOpen = openSlug === treatment.slug;
            return (
              <Reveal key={treatment.slug} delay={index * 0.04}>
                <article className="card-surface flex h-full flex-col overflow-hidden">
                  <div className="relative aspect-[4/3] overflow-hidden bg-navy/5">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-premium hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="caption-3 text-gold-deep">Treatment category</p>
                    <h3 className="title-1 mt-3 text-navy">{treatment.name}</h3>
                    <p className="body-6 mt-3 text-muted">{treatment.summary}</p>

                    <button
                      type="button"
                      onClick={() => setOpenSlug(isOpen ? null : treatment.slug)}
                      aria-expanded={isOpen}
                      aria-controls={`treatment-${treatment.slug}`}
                      className="mt-6 inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-navy/15 px-4 py-2 button-sm text-navy transition-[color,border-color,background-color] duration-200 ease-premium hover:border-navy/40 hover:bg-navy/[0.03]"
                    >
                      {isOpen ? "Hide details" : "View treatment details"}
                      <CaretDown
                        size={16}
                        weight="regular"
                        aria-hidden="true"
                        className={cn(
                          "transition-transform duration-300 ease-premium",
                          isOpen && "rotate-180",
                        )}
                      />
                    </button>

                    <div
                      id={`treatment-${treatment.slug}`}
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-500 ease-premium",
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <div className="mt-5 border-t border-navy/10 pt-5">
                          <p className="body-6 text-muted">{treatment.details}</p>
                          <p className="caption-3 mt-4 text-navy">Commonly includes</p>
                          <ul className="mt-3 space-y-2">
                            {treatment.includes.map((item) => (
                              <li key={item} className="caption-2 flex items-start gap-2 text-muted">
                                <CheckCircle
                                  size={16}
                                  weight="regular"
                                  className="mt-0.5 shrink-0 text-gold-deep"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                          <p className="caption-2 mt-4 rounded-xl bg-ivory px-4 py-3 text-navy/75">
                            <span className="font-medium text-navy">What to expect: </span>
                            {treatment.expectation}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center gap-4 rounded-2xl border border-navy/10 bg-white px-6 py-5">
            <p className="body-6 text-muted">
              Not sure which treatment is right for you? Start with a consultation and we will help you find the right next step.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 button-sm text-navy underline decoration-navy/25 underline-offset-4 transition-colors duration-200 hover:decoration-navy"
            >
              Book an appointment
              <ArrowRight size={16} weight="regular" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
