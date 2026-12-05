import Link from "next/link";
import { ArrowLeft, Tooth } from "@phosphor-icons/react/dist/ssr";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata(
  "Page not found | Lumen Dental Studio",
  "The page you were looking for could not be found.",
  "/404",
);

export default function NotFound() {
  return (
    <main id="main-content" className="flex flex-1 items-center justify-center px-6 py-32">
      <div className="max-w-xl text-center">
        <div className="mx-auto flex size-16 items-center justify-center rounded-[1.5rem] border border-navy/10 bg-white text-gold-deep">
          <Tooth size={30} weight="regular" aria-hidden="true" />
        </div>
        <p className="eyebrow mt-8">404</p>
        <h1 className="heading-2 mt-4 text-navy">This page has moved out of view.</h1>
        <p className="body-3 mt-4 text-muted">
          The page you were looking for is not available. Head back to the clinic homepage and continue from there.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full border border-navy bg-navy px-4 py-2 button-md text-ivory transition-colors duration-200 ease-premium hover:bg-navy-deep"
        >
          <ArrowLeft size={18} weight="regular" aria-hidden="true" />
          Back to home
        </Link>
      </div>
    </main>
  );
}
