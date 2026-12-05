import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { site } from "@/lib/config";

export const metadata: Metadata = createMetadata(
  "Terms and conditions | Lumen Dental Studio",
  "Read the terms for using the Lumen Dental Studio demonstration website.",
  "/terms",
);

export default function TermsPage() {
  return (
    <main id="main-content" className="flex-1 pt-32 pb-20">
      <div className="container-shell max-w-3xl">
        <p className="eyebrow">Legal</p>
        <h1 className="heading-2 mt-4 text-navy">Terms and conditions</h1>
        <p className="body-3 mt-6 text-muted">
          This page is a demonstration template. Replace it with your clinic&apos;s reviewed terms before launch.
        </p>
        <div className="mt-10 space-y-8">
          <section>
            <h2 className="title-1 text-navy">Website use</h2>
            <p className="body-6 mt-3 text-muted">
              This website provides general information about a dental clinic concept and allows visitors to send appointment enquiries. Content is for information only and should not be taken as medical advice.
            </p>
          </section>
          <section>
            <h2 className="title-1 text-navy">Appointments</h2>
            <p className="body-6 mt-3 text-muted">
              Submitting an enquiry does not confirm an appointment. Appointment times, treatment suitability and availability must be confirmed directly by the clinic.
            </p>
          </section>
          <section>
            <h2 className="title-1 text-navy">Accuracy</h2>
            <p className="body-6 mt-3 text-muted">
              This demonstration site uses illustrative content. Before launch, replace all clinic details, team information, images, policies and service descriptions with accurate, approved information.
            </p>
          </section>
          <section>
            <h2 className="title-1 text-navy">Contact</h2>
            <p className="body-6 mt-3 text-muted">
              For questions about these terms, contact{" "}
              <a className="underline decoration-navy/25 underline-offset-4" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
