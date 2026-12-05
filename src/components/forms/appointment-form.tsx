"use client";

import { useState } from "react";
import { CircleNotch, PaperPlaneTilt, WhatsappLogo } from "@phosphor-icons/react";
import { getWhatsAppLink, site } from "@/lib/config";
import { treatments } from "@/lib/content";
import { isValidEmail, isValidPhone } from "@/lib/utils";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  date: string;
  treatment: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  date: "",
  treatment: "",
  message: "",
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Please enter your full name.";
  if (!values.email.trim()) errors.email = "Please enter your email address.";
  else if (!isValidEmail(values.email)) errors.email = "Please enter a valid email address.";
  if (!values.phone.trim()) errors.phone = "Please enter a phone number.";
  else if (!isValidPhone(values.phone)) errors.phone = "Please enter a valid phone number.";
  if (!values.date) errors.date = "Please choose a preferred date.";
  if (!values.treatment) errors.treatment = "Please select a treatment.";
  if (!values.message.trim()) errors.message = "Please add a short message.";
  return errors;
}

export function AppointmentForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const whatsapp = getWhatsAppLink();
  const endpoint = site.formspreeEndpoint;

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setStatusMessage("Please check the highlighted fields and try again.");
      return;
    }

    if (!endpoint) {
      setStatus("error");
      setStatusMessage(
        "This demo form is not connected yet. Add NEXT_PUBLIC_FORMSPREE_ENDPOINT to enable submissions.",
      );
      return;
    }

    setStatus("loading");
    setStatusMessage("");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          phone: values.phone,
          preferredDate: values.date,
          preferredTreatment: values.treatment,
          message: values.message,
          _subject: `Appointment enquiry from ${values.name}`,
        }),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setStatus("success");
      setStatusMessage(
        "Thank you. Your enquiry has been sent. The clinic will follow up to confirm availability.",
      );
      setValues(initialValues);
    } catch {
      setStatus("error");
      setStatusMessage(
        "Something went wrong while sending your enquiry. Please try again or use WhatsApp if available.",
      );
    }
  }

  const fieldClass =
    "mt-2 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 body-6 text-ink placeholder:text-ink/35 transition-[border-color,box-shadow] duration-200 ease-premium focus:border-ink/40 focus:outline-none focus:ring-2 focus:ring-peach-deep/25";
  const labelClass = "caption-3 text-ink";

  return (
    <form onSubmit={handleSubmit} className="card-surface p-6 sm:p-8" noValidate>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Appointment enquiry</p>
          <h3 className="title-1 mt-3 text-ink">Request a visit</h3>
          <p className="body-6 mt-2 text-muted">
            Share a few details and the clinic can follow up to confirm a suitable time.
          </p>
        </div>
        {whatsapp ? (
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 items-center gap-2 rounded-full border border-ink/15 px-4 py-2 button-sm text-ink transition-colors duration-200 ease-premium hover:bg-ink/[0.03] sm:inline-flex"
          >
            <WhatsappLogo size={16} weight="regular" aria-hidden="true" />
            WhatsApp
          </a>
        ) : null}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>Full name</label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            className={fieldClass}
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            placeholder="Your name"
            required
          />
          {errors.name ? <p id="name-error" className="caption-2 mt-2 text-peach-deep">{errors.name}</p> : null}
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={fieldClass}
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            placeholder="you@example.com"
            required
          />
          {errors.email ? <p id="email-error" className="caption-2 mt-2 text-peach-deep">{errors.email}</p> : null}
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>Phone number</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={fieldClass}
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            placeholder="+91 90000 00000"
            required
          />
          {errors.phone ? <p id="phone-error" className="caption-2 mt-2 text-peach-deep">{errors.phone}</p> : null}
        </div>
        <div>
          <label htmlFor="date" className={labelClass}>Preferred date</label>
          <input
            id="date"
            name="date"
            type="date"
            className={fieldClass}
            value={values.date}
            onChange={(e) => update("date", e.target.value)}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "date-error" : undefined}
            required
          />
          {errors.date ? <p id="date-error" className="caption-2 mt-2 text-peach-deep">{errors.date}</p> : null}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="treatment" className={labelClass}>Preferred treatment</label>
          <select
            id="treatment"
            name="treatment"
            className={fieldClass}
            value={values.treatment}
            onChange={(e) => update("treatment", e.target.value)}
            aria-invalid={Boolean(errors.treatment)}
            aria-describedby={errors.treatment ? "treatment-error" : undefined}
            required
          >
            <option value="">Select a treatment</option>
            {treatments.map((treatment) => (
              <option key={treatment.slug} value={treatment.name}>
                {treatment.name}
              </option>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
          {errors.treatment ? <p id="treatment-error" className="caption-2 mt-2 text-peach-deep">{errors.treatment}</p> : null}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClass}>Message</label>
          <textarea
            id="message"
            name="message"
            rows={4}
            className={fieldClass}
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            placeholder="Tell us what you would like help with."
            required
          />
          {errors.message ? <p id="message-error" className="caption-2 mt-2 text-peach-deep">{errors.message}</p> : null}
        </div>
      </div>

      <p className="caption-2 mt-5 text-muted">
        Submitting this form sends an enquiry only. It does not confirm an appointment. The clinic will contact you to confirm availability.
      </p>

      {statusMessage ? (
        <p
          role="status"
          aria-live="polite"
          className={`caption-2 mt-4 rounded-xl px-4 py-3 ${
            status === "success"
              ? "bg-powder-soft text-ink"
              : "bg-peach/25 text-peach-deep"
          }`}
        >
          {statusMessage}
        </p>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-ink bg-ink px-5 py-2 button-md text-lavender transition-[color,background-color,transform,opacity] duration-200 ease-premium hover:bg-ink-deep active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "loading" ? (
            <>
              <CircleNotch size={18} className="animate-spin" aria-hidden="true" />
              Sending enquiry
            </>
          ) : (
            <>
              <PaperPlaneTilt size={18} weight="regular" aria-hidden="true" />
              Send enquiry
            </>
          )}
        </button>
        {whatsapp ? (
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 button-sm text-ink underline decoration-ink/25 underline-offset-4 sm:hidden"
          >
            <WhatsappLogo size={16} weight="regular" aria-hidden="true" />
            Send a WhatsApp enquiry
          </a>
        ) : null}
      </div>
    </form>
  );
}
