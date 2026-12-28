import type { LandingContent } from "../types";

export const en: LandingContent = {
  meta: {
    title: "Veinshot | Software consultancy",
    description:
      "Veinshot is a software consultancy. You bring us a problem and we deliver a working solution, at a fixed price agreed in writing.",
    ogImage: "/og-en.png",
    ogAlt: "Veinshot, software consultancy. Straight to the point.",
  },
  brand: {
    homeLabel: "Veinshot, home",
    tagline: "Software consultancy, 100% remote, in English and Spanish.",
    email: {
      label: "hello@veinshot.com",
      href: "mailto:hello@veinshot.com",
    },
  },
  nav: {
    label: "Main",
    footerLabel: "Footer",
    localeLabel: "Language",
    skipLabel: "Skip to content",
    items: [
      { label: "Solutions", href: "#solutions" },
      { label: "Work", href: "#work" },
      { label: "Process", href: "#process" },
      { label: "Questions", href: "#questions" },
    ],
  },
  cta: { label: "Start a project", href: "#contact" },
  hero: {
    headline: ["Straight", "to the", "point."],
    lead: "Veinshot is a software consultancy. You bring us a problem and we deliver a working solution, at a fixed price agreed in writing.",
  },
  solutions: {
    headline: "What hurts?",
    lead: "Four problems we solve.",
    items: [
      {
        id: "mvp",
        pain: "I have the idea, not the product",
        offer: "An MVP in four to six weeks",
        description: "One goal, a fixed scope and a date. You finish with a working product.",
      },
      {
        id: "product",
        pain: "I need the whole product built",
        offer: "A web product, end to end",
        description:
          "We design and build your product, from architecture to deployment, with the stack the problem calls for.",
      },
      {
        id: "ai",
        pain: "My team does it all by hand",
        offer: "AI inside your workflow",
        description:
          "We connect language models to what you already use: agents, search over your data and automation.",
      },
      {
        id: "rescue",
        pain: "Nobody dares touch the code",
        offer: "Code audit and rescue",
        description:
          "We review architecture, performance and technical debt. You get a report and a plan, and we can carry it out.",
      },
    ],
  },
  work: {
    headline: "Work",
    lead: "Our own products and team projects, each with its current stage. The next one could be yours.",
    projects: [
      {
        id: "tcaps",
        name: "Tcaps",
        description: "Turns photos and messages into a page to give as a present, with a link and a QR code.",
        stage: "Live at tcaps.app",
        href: "https://tcaps.app",
        mediaAlt:
          "A present made with Tcaps: a projector lights a screen with beach photos while the film strip runs",
      },
      {
        id: "chatbot",
        name: "Financial Chatbot",
        description:
          "Answers questions about NASDAQ companies and cites the annual report it draws on.",
        stage: "In development, a team project at AnyoneAI",
        mediaAlt:
          "Illustration: a chatbot answer linked to the sentence of the annual report that backs it",
      },
      {
        id: "visa",
        name: "Visa Appointments",
        description:
          "Watches the calendar and moves your appointment to an earlier date that meets your conditions.",
        stage: "In development, independent service",
        mediaAlt: "Illustration: an appointment moves from June to April",
      },
      {
        id: "novaris",
        name: "Novaris News",
        description:
          "Web radio with two news bulletins a day, narrated by AI, with their sources.",
        stage: "In development",
        mediaAlt: "Illustration: two audio bulletins, at 8:00 and at 18:00",
      },
      {
        id: "ruvia",
        name: "Ruvia",
        description:
          "Motorcycle rides, with one app for the passenger and another for the driver.",
        stage: "Prototype",
        mediaAlt: "Illustration: a motorcycle follows the route of a trip on the map",
      },
    ],
    yours: {
      name: "Yours",
      description: "Tell us what you need and we will send you scope, timeline and price.",
    },
    note: "The drawings represent projects in development or at prototype stage. Visa Appointments is an independent service, not affiliated with the U.S. government.",
    film: { play: "Play video", pause: "Pause video" },
    months: ["April", "June"],
  },
  agreement: {
    figure: "100%",
    claim: "of the code is yours",
    detail:
      "You keep the code and the documentation. Carry on with us, with your team or with another provider.",
    terms: [
      { headline: "1 price", description: "Fixed and in writing. You know it before we start." },
      { headline: "Every week", description: "Working software you can try." },
      { headline: "1 month", description: "Support included after delivery." },
    ],
  },
  process: {
    headline: "Process",
    steps: [
      {
        name: "Intake",
        description:
          "You tell us the problem. We ask about goals, constraints and budget before proposing anything.",
      },
      {
        name: "Prescription",
        description:
          "You get a written scope: what gets built, how long it takes and what it costs. We start when you approve it.",
      },
      {
        name: "Treatment",
        description: "We work in short cycles. Every week you have working software you can try.",
      },
      {
        name: "Discharge",
        description: "You get the code and the documentation. Your month of support starts here.",
      },
    ],
  },
  questions: {
    headline: "Questions",
    lead: "Franccesco Jaimes leads Veinshot and runs every project, from the first conversation to delivery. We work 100% remotely, in English and Spanish.",
    items: [
      {
        question: "How do you price projects?",
        answer:
          "With a fixed price for a written scope. We don't publish rates because the cost depends on what has to be built. First we ask a few questions, then you get a single figure.",
      },
      {
        question: "What if the scope changes halfway through?",
        answer:
          "What we agreed is delivered at the price we agreed. New ideas are scoped and priced separately.",
      },
      {
        question: "Do you work with existing teams?",
        answer:
          "Yes. We can own the whole build or join your team, in your repository and with your process.",
      },
      {
        question: "What happens after delivery?",
        answer:
          "During the month of support, if something we wrote fails, we fix it. Maintenance after that goes in a separate contract.",
      },
      {
        question: "Is there a minimum project size?",
        answer: "No. A small project also gets a written scope and a fixed price.",
      },
    ],
  },
  contact: {
    headline: ["Tell us", "where it hurts."],
    lead: "Describe the problem in an email. We'll ask a few questions, then send scope, timeline and a fixed price in writing.",
    action: {
      label: "Send us an email",
      href: "mailto:hello@veinshot.com?subject=I%20have%20a%20project",
    },
  },
  notFound: {
    headline: "Flatline.",
    lead: "This page doesn't exist, or it was never in scope.",
    action: { label: "Back to the home page", href: "/" },
  },
};
