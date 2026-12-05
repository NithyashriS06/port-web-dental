export type NavItem = {
  label: string;
  href: string;
};

export type Treatment = {
  slug: string;
  name: string;
  summary: string;
  details: string;
  includes: string[];
  expectation: string;
  imageKey: keyof typeof import("@/lib/images").images;
};

export type Dentist = {
  name: string;
  focus: string;
  intro: string;
  imageKey: keyof typeof import("@/lib/images").images;
};

export type Testimonial = {
  quote: string;
  name: string;
  context: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type JourneyStep = {
  title: string;
  description: string;
};
