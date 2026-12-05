"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CalendarBlank } from "@phosphor-icons/react";
import { primaryNav } from "@/lib/config";
import { cn } from "@/lib/utils";
import { premiumEase } from "@/lib/motion";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#top");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const sections = primaryNav
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((element): element is HTMLElement => Boolean(element));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: [0, 0.1, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    toggleRef.current?.focus();
  };

  return (
    <>
      <header className="fixed top-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2">
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between rounded-full border border-ink/10 bg-lavender/90 px-4 py-2 shadow-[0_8px_30px_rgba(38,52,77,0.08)] backdrop-blur-xl"
        >
          <Link
            href="#top"
            onClick={close}
            className="flex items-center gap-2 rounded-full px-2 py-1"
            aria-label="Lumen Dental Studio, home"
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-ink text-peach">
              <span className="block size-3 rounded-full border-2 border-peach" />
            </span>
            <span className="leading-tight">
              <span className="title-4 block text-ink">Lumen</span>
              <span className="caption-5 block text-muted">Dental Studio</span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active === item.href ? "page" : undefined}
                className={cn(
                  "caption-4 rounded-full px-3 py-2 transition-colors duration-200 ease-premium hover:bg-ink/[0.05] hover:text-ink",
                  active === item.href ? "bg-ink/[0.06] text-ink" : "text-muted",
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="#contact"
              className="hidden min-h-11 items-center gap-2 rounded-full border border-ink bg-ink px-4 py-2 button-sm text-lavender transition-colors duration-200 ease-premium hover:bg-ink-deep sm:inline-flex"
            >
              <CalendarBlank size={16} weight="regular" aria-hidden="true" />
              Book an appointment
            </Link>
            <button
              ref={toggleRef}
              type="button"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
              className="flex size-11 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors duration-200 ease-premium hover:bg-ink/[0.04] lg:hidden"
            >
              <span className="relative block size-5" aria-hidden="true">
                <motion.span
                  className="absolute top-[5px] left-0 block h-0.5 w-5 rounded-full bg-current"
                  animate={open ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                  transition={{ duration: reduce ? 0 : 0.4, ease: premiumEase }}
                />
                <motion.span
                  className="absolute top-[15px] left-0 block h-0.5 w-5 rounded-full bg-current"
                  animate={open ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                  transition={{ duration: reduce ? 0 : 0.4, ease: premiumEase }}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="on-dark fixed inset-0 z-40 flex flex-col bg-ink-deep/95 px-6 pt-28 pb-12 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.3, ease: premiumEase }}
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {primaryNav.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: reduce ? 0 : 0.5,
                    ease: premiumEase,
                    delay: reduce ? 0 : Math.min(index * 0.06, 0.36),
                  }}
                >
                  <Link
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={item.href}
                    onClick={close}
                    aria-current={active === item.href ? "page" : undefined}
                    className={cn(
                      "heading-5 block border-b border-lavender/10 py-4 text-lavender transition-colors duration-200 ease-premium hover:text-peach",
                      active === item.href && "text-peach",
                    )}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.5, ease: premiumEase, delay: 0.36 }}
              className="mt-8"
            >
              <Link
                href="#contact"
                onClick={close}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-peach bg-peach px-4 py-2 button-md text-ink transition-colors duration-200 ease-premium hover:bg-lavender hover:border-lavender"
              >
                <CalendarBlank size={18} weight="regular" aria-hidden="true" />
                Book an appointment
              </Link>
              <p className="caption-2 mt-6 max-w-[280px] text-lavender/60">
                Lumen Dental Studio is a demonstration concept. Details are illustrative.
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
