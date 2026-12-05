import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { site } from "@/lib/config";

export const metadata: Metadata = createMetadata(
  "Privacy policy | Lumen Dental Studio",
  "Read how Lumen Dental Studio handles enquiry information submitted through this website.",
  "/privacy",
);

export default function PrivacyPage() {
  return (
    <main id="main-content" className="flex-1 pt-32 pb-20">
      <div className="container-shell max-w-3xl">
        <p className="eyebrow">Legal</p>
        <h1 className="heading-2 mt-4 text-navy">Privacy policy</h1>
        <p className="body-3 mt-6 text-muted">
          This page is a demonstration template. Replace it with your clinic&apos;s reviewed privacy policy before launch.
        </p>
        <div className="mt-10 space-y-8">
          <section>
            <h2 className="title-1 text-navy">Information you share</h2>
            <p className="body-6 mt-3 text-muted">
              When you submit an appointment enquiry, you may provide your name, email address, phone number, preferred appointment date, preferred treatment and a message. Please avoid sharing sensitive medical details through the general enquiry form.
            </p>
          </section>
          <section>
            <h2 className="title-1 text-navy">How information is used</h2>
            <p className="body-6 mt-3 text-muted">
              Enquiry information is used to respond to your request and discuss appointment availability. This demo site does not provide real-time appointment confirmation.
            </p>
          </section>
          <section>
            <h2 className="title-1 text-navy">Third party services</h2>
            <p className="body-6 mt-3 text-muted">
              If configured, form submissions may be processed by Formspree and map content may be provided by Google Maps. Review the privacy practices of any third party services you enable.
            </p>
          </section>
          <section>
            <h2 className="title-1 text-navy">Contact</h2>
            <p className="body-6 mt-3 text-muted">
              For privacy questions, contact the clinic at{" "}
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
