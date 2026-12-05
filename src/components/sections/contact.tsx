import {
  Clock,
  EnvelopeSimple,
  MapPin,
  Phone,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import { site, getWhatsAppLink } from "@/lib/config";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { AppointmentForm } from "@/components/forms/appointment-form";

export function Contact() {
  const whatsapp = getWhatsAppLink();

  return (
    <section id="contact" className="section-pad">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Contact and appointment enquiry"
            title="Ready when you are."
            description="Send an enquiry, ask a question, or plan your next visit. We will follow up to confirm the right appointment time for you."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="space-y-6">
              <div className="card-surface p-6 sm:p-8">
                <p className="title-2 text-navy">Clinic details</p>
                <div className="mt-6 space-y-5">
                  <div className="flex gap-4">
                    <MapPin size={22} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                    <div>
                      <p className="caption-3 text-navy">Address</p>
                      <p className="body-6 mt-1 text-muted">
                        {site.addressLine}
                        <br />
                        {site.addressCity}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Clock size={22} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                    <div>
                      <p className="caption-3 text-navy">Opening hours</p>
                      <p className="body-6 mt-1 text-muted">{site.openingHours}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Phone size={22} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                    <div>
                      <p className="caption-3 text-navy">Phone</p>
                      <a
                        href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}
                        className="body-6 mt-1 block text-muted underline decoration-navy/20 underline-offset-4 transition-colors duration-200 hover:text-navy"
                      >
                        {site.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <EnvelopeSimple size={22} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                    <div>
                      <p className="caption-3 text-navy">Email</p>
                      <a
                        href={`mailto:${site.email}`}
                        className="body-6 mt-1 block text-muted underline decoration-navy/20 underline-offset-4 transition-colors duration-200 hover:text-navy"
                      >
                        {site.email}
                      </a>
                    </div>
                  </div>
                </div>

                {whatsapp ? (
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full border border-navy bg-navy px-4 py-2 button-sm text-ivory transition-colors duration-200 ease-premium hover:bg-navy-deep"
                  >
                    <WhatsappLogo size={18} weight="regular" aria-hidden="true" />
                    Message on WhatsApp
                  </a>
                ) : (
                  <p className="caption-2 mt-8 rounded-xl bg-ivory px-4 py-3 text-muted">
                    WhatsApp enquiries will appear here once a clinic number is configured.
                  </p>
                )}
              </div>

              <div className="overflow-hidden rounded-2xl border border-navy/10 bg-white">
                {site.mapsEmbedUrl ? (
                  <iframe
                    title="Lumen Dental Studio location map"
                    src={site.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-72 w-full border-0"
                  />
                ) : (
                  <div className="flex h-72 flex-col justify-end bg-[#EAE6DC] p-8">
                    <p className="eyebrow">Clinic location</p>
                    <p className="heading-5 mt-3 max-w-sm text-navy">
                      Find us in Bengaluru.
                    </p>
                    <p className="body-6 mt-3 max-w-sm text-muted">
                      {site.addressLine}, {site.addressCity}. Add a Google Maps embed URL to show an interactive map here.
                    </p>
                  </div>
                )}
              </div>

              <p className="caption-2 text-muted">
                Emergency care note: for severe pain, swelling, injury or a medical emergency, seek immediate medical care. For urgent dental help, contact the clinic directly for guidance on the next available appointment.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <AppointmentForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
