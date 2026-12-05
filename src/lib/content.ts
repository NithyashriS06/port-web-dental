import type { Dentist, FaqItem, JourneyStep, Testimonial, Treatment } from "@/types";

export const treatments: Treatment[] = [
  {
    slug: "general-dentistry",
    name: "General dentistry",
    summary:
      "Routine care for everyday dental health, from checkups to practical treatment when something needs attention.",
    details:
      "General dentistry covers the visits that keep your teeth and gums healthy over time. It is also the place to start when you have discomfort, sensitivity or a concern you want checked early.",
    includes: [
      "Dental checkups",
      "Teeth cleaning and scaling",
      "Dental fillings",
      "Tooth extractions",
      "Root canal treatment",
      "Gum disease treatment",
    ],
    expectation:
      "Your dentist will assess the concern, explain the options in plain language, and recommend a next step that suits your needs.",
    imageKey: "general",
  },
  {
    slug: "cosmetic-dentistry",
    name: "Cosmetic dentistry",
    summary:
      "Thoughtful improvements that support a natural looking smile and help you feel more confident.",
    details:
      "Cosmetic dentistry focuses on the appearance of your teeth while keeping comfort and oral health in view. Every plan starts with a conversation about the result you want.",
    includes: [
      "Teeth whitening",
      "Dental veneers",
      "Smile makeovers",
      "Cosmetic bonding",
      "Smile correction",
    ],
    expectation:
      "You can expect a clear discussion about suitable options, timelines and care, without pressure to choose a treatment that does not feel right.",
    imageKey: "cosmetic",
  },
  {
    slug: "orthodontics",
    name: "Orthodontics",
    summary:
      "Options for straighter teeth and a more comfortable bite, planned around your routine.",
    details:
      "Orthodontic care helps guide teeth into a healthier position. We offer approaches for teens and adults, with guidance on what each option involves day to day.",
    includes: [
      "Traditional braces",
      "Clear aligners",
      "Retainers",
      "Bite correction",
    ],
    expectation:
      "After an assessment, you will receive a clear plan that explains the recommended approach, expected milestones and how to care for your teeth during treatment.",
    imageKey: "orthodontics",
  },
  {
    slug: "dental-implants",
    name: "Dental implants",
    summary:
      "A stable way to replace missing teeth, planned carefully for comfort, function and appearance.",
    details:
      "Dental implants can restore the look and function of a missing tooth. Treatment planning considers your oral health, timeline and the result you want to achieve.",
    includes: [
      "Dental implants",
      "Crowns and bridges",
      "Dentures",
      "Full mouth rehabilitation planning",
    ],
    expectation:
      "You will receive a step by step explanation of the process, including assessment, treatment stages and aftercare.",
    imageKey: "implants",
  },
  {
    slug: "pediatric-dentistry",
    name: "Pediatric dentistry",
    summary:
      "Gentle dental visits that help children feel comfortable and build healthy habits early.",
    details:
      "Children benefit from dental care that is patient, friendly and easy to understand. We focus on prevention, comfort and helping young patients feel at ease in the chair.",
    includes: [
      "Children's checkups",
      "Preventive care",
      "Gentle hygiene visits",
      "Early habit guidance",
    ],
    expectation:
      "Appointments are paced to help children settle in, with simple explanations for parents and young patients.",
    imageKey: "pediatric",
  },
  {
    slug: "preventive-care",
    name: "Preventive care",
    summary:
      "Small, regular steps that protect your teeth and gums and help avoid bigger problems later.",
    details:
      "Preventive care is the foundation of a healthy smile. Regular visits make it easier to spot concerns early and keep your daily care on track.",
    includes: [
      "Hygiene visits",
      "Gum health checks",
      "Sealants",
      "Personalised prevention advice",
    ],
    expectation:
      "You will leave with practical guidance you can use at home and a clear recommendation for when to return.",
    imageKey: "preventive",
  },
];

export const dentists: Dentist[] = [
  {
    name: "Dr. Anaya Rao",
    focus: "General and restorative dentistry",
    intro:
      "Anaya is known for a calm chairside manner and clear explanations that help patients feel comfortable making decisions about their care.",
    imageKey: "dentist1",
  },
  {
    name: "Dr. Meera Iyer",
    focus: "Cosmetic dentistry and preventive care",
    intro:
      "Meera enjoys helping patients understand their options and build simple routines that support long term oral health.",
    imageKey: "dentist2",
  },
  {
    name: "Dr. Karan Malhotra",
    focus: "Orthodontics and implant planning",
    intro:
      "Karan takes a planning first approach, making sure patients know what to expect before treatment begins and at each stage after.",
    imageKey: "dentist3",
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "The visit felt unhurried and easy to follow. I appreciated how clearly each option was explained before I made a decision.",
    name: "Sample patient, A. S.",
    context: "General checkup (sample feedback)",
  },
  {
    quote:
      "The clinic atmosphere was calm and welcoming. I left knowing exactly what the next steps would be and when to come back.",
    name: "Sample patient, R. M.",
    context: "Preventive care visit (sample feedback)",
  },
  {
    quote:
      "Booking an enquiry was simple, and the consultation felt thoughtful from start to finish. The whole experience felt well organised.",
    name: "Sample patient, L. K.",
    context: "Consultation visit (sample feedback)",
  },
];

export const journeySteps: JourneyStep[] = [
  {
    title: "Book an appointment",
    description:
      "Choose a preferred time and treatment using the enquiry form or WhatsApp. The clinic follows up to confirm availability.",
  },
  {
    title: "Consultation and assessment",
    description:
      "Your dentist listens to your concerns, examines your oral health, and explains the findings in plain language.",
  },
  {
    title: "Personalised treatment plan",
    description:
      "You leave with a clear plan, recommended next steps, and time to ask questions before deciding.",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "How can I book an appointment?",
    answer:
      "Use the appointment enquiry form on this page or send a WhatsApp message. The clinic will contact you to confirm an available time. Submitting an enquiry does not automatically confirm an appointment.",
  },
  {
    question: "What should I expect at my first visit?",
    answer:
      "Your first visit usually includes a conversation about your concerns, an oral assessment, and a clear explanation of possible next steps.",
  },
  {
    question: "Which treatments do you offer?",
    answer:
      "Lumen Dental Studio offers general dentistry, cosmetic dentistry, orthodontics, dental implants, pediatric dentistry and preventive care. You can explore each category in the treatments section.",
  },
  {
    question: "Do you offer routine dental checkups?",
    answer:
      "Yes. Routine checkups and preventive visits are part of the general and preventive care services listed on this page.",
  },
  {
    question: "How should I prepare for my appointment?",
    answer:
      "Bring any relevant dental records if you have them, and arrive a little early so you can share your concerns comfortably. If you have specific questions, include them in your enquiry.",
  },
  {
    question: "Do you accept insurance?",
    answer:
      "Insurance coverage can vary by provider and treatment. Please contact the clinic with your insurance details before your visit so the team can confirm what applies.",
  },
  {
    question: "What if I have a dental emergency?",
    answer:
      "If you need urgent dental help, contact the clinic directly by phone or WhatsApp for guidance on the next available appointment. For severe pain, swelling, injury or a medical emergency, seek immediate medical care.",
  },
  {
    question: "Where is the clinic located?",
    answer:
      "The demo address is 12 Amber Lane, Demo District, Bengaluru, Karnataka. Replace this with the clinic's real address and map link before launch.",
  },
];
