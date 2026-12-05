import type { Metadata, Viewport } from "next";
import { Manrope, Newsreader } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { createMetadata } from "@/lib/seo";

// Headings use an editorial serif. Tacite is a licensed single-weight serif and
// the files are not in this repository yet, so Newsreader is the close,
// freely licensed stand-in until the licensed Tacite .woff2 files are supplied.
const headingFont = Newsreader({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
});

const bodyFont = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = createMetadata(
  "Lumen Dental Studio | Dental clinic in Bengaluru (demo)",
  "Lumen Dental Studio is a premium dental clinic demo in Bengaluru. Explore treatments, meet the team, and send an appointment enquiry online.",
  "/",
);

export const viewport: Viewport = {
  themeColor: "#e9e8f8",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${bodyFont.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
