"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const lines = ["A healthier smile starts", "with a visit that feels easy."];

export function TaglineReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const words = Array.from(node.querySelectorAll<HTMLElement>("[data-tagline-word]"));

    if (reduce) {
      words.forEach((word) => word.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -18% 0px", threshold: 0.6 },
    );

    words.forEach((word) => observer.observe(word));
    return () => observer.disconnect();
  }, [reduce]);

  return (
    <section className="bg-powder-soft py-20 md:py-28" aria-label="Clinic promise">
      <div className="container-shell">
        <div ref={ref} className="mx-auto max-w-5xl text-center">
          <div className="mx-auto mb-6 h-1 w-14 rounded-full bg-peach" aria-hidden="true" />
          <p className="eyebrow mb-6">The Lumen approach</p>
          <h2 className="heading-2 mx-auto max-w-[980px] text-ink">
            {lines.map((line, lineIndex) => (
              <span key={line} className="block">
                {line.split(" ").map((word) => (
                  <span key={`${lineIndex}-${word}`} data-tagline-word>
                    {word}{" "}
                  </span>
                ))}
              </span>
            ))}
          </h2>
          <p className="body-3 mx-auto mt-8 max-w-[680px] text-muted">
            We believe good dental care should feel clear, comfortable and personal,
            so you always know what is happening and why it matters.
          </p>
        </div>
      </div>
    </section>
  );
}
