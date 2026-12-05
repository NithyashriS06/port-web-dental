import type { NavItem } from "@/types";

const rawWhatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

export const site = {
  name: "Lumen Dental Studio",
  shortName: "Lumen",
  demo: true,
  demoNotice:
    "Demonstration website. Clinic details, team profiles and patient feedback are illustrative.",
  heroEyebrow: "Dental care in Bengaluru (demo)",
  heroHeadlineLines: ["Dental care that feels", "calm, clear, and considered."],
  heroDescription:
    "Thoughtful dental care for everyday needs and confident smiles, with clear explanations at every step.",
  heroCaption: "A calm room, a careful conversation, and a plan you understand.",
  shortIntro:
    "Lumen Dental Studio is a demonstration concept for a boutique dental practice built around calm visits and clear treatment plans.",
  email: "hello@lumendental.example",
  phone: "+91 90000 00000 (demo)",
  whatsappNumber: rawWhatsapp,
  whatsappMessage:
    "Hello Lumen Dental Studio, I would like to enquire about a dental appointment.",
  addressLine: "12 Amber Lane, Demo District",
  addressCity: "Bengaluru, Karnataka (demo)",
  openingHours: "Monday to Saturday, 9 am to 6 pm (demo)",
  mapsEmbedUrl: process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ?? "",
  formspreeEndpoint: process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? "",
  siteUrl: rawSiteUrl.replace(/\/$/, ""),
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
  ogImage:
    "https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630&fit=crop",
} as const;

export function getWhatsAppLink(): string | null {
  const digits = site.whatsappNumber.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(site.whatsappMessage)}`;
}

export const primaryNav: NavItem[] = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Treatments", href: "#treatments" },
  { label: "Our dentists", href: "#dentists" },
  { label: "Patient reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export const footerNav: NavItem[] = [
  { label: "About the clinic", href: "#about" },
  { label: "Treatments", href: "#treatments" },
  { label: "Our dentists", href: "#dentists" },
  { label: "Patient journey", href: "#journey" },
  { label: "Patient reviews", href: "#reviews" },
  { label: "Gallery", href: "#gallery" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const legalNav: NavItem[] = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms and conditions", href: "/terms" },
];

export const treatmentNav: NavItem[] = [
  { label: "General dentistry", href: "#treatments" },
  { label: "Cosmetic dentistry", href: "#treatments" },
  { label: "Orthodontics", href: "#treatments" },
  { label: "Dental implants", href: "#treatments" },
  { label: "Pediatric dentistry", href: "#treatments" },
  { label: "Preventive care", href: "#treatments" },
];
