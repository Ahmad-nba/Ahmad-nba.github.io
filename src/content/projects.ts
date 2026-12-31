import type { StaticImageData } from "next/image";
import ferox from "@/images/ferox-ai-fest.webp";
import manya from "@/images/manya-pitch.webp";
import trophyCreative from "@/images/trophy-creative.webp";
import trophyWinner from "@/images/trophy-winner.webp";

export type Status = "Building" | "Building the MVP" | "Exploring" | "Pilot" | "Deployed" | "Archived";

export type Block = { heading: string; body?: string[]; list?: string[]; draft?: string };

export type Project = {
  slug: string;
  name: string;
  status: Status;
  role: string;
  summary: string;
  headline: string;
  facts: { label: string; value: string }[];
  image?: { src: StaticImageData; alt: string; caption: string };
  blocks: Block[];
  gallery?: { src: StaticImageData; alt: string; caption: string }[];
};

export const projects: Project[] = [
  {
    slug: "zurisale",
    name: "Zurisale",
    status: "Building",
    role: "Founder and technical lead",
    summary:
      "Shop owners answer customers and collect orders by hand, one chat at a time. Zurisale is a WhatsApp agent that holds that conversation the way the owner would.",
    headline: "I am building a WhatsApp agent that sells the way the shop owner would.",
    facts: [
      { label: "For", value: "Small businesses that sell on WhatsApp" },
      { label: "Before", value: "Known as Afrisale" },
    ],
    blocks: [
      {
        heading: "It started with a job advert",
        body: [
          "I was studying AI agents when I saw a woman advertising for someone to reply to her customers and collect their orders.",
          "I began to wonder whether software could do that job properly, beyond sending automatic replies. That grew into the question behind Zurisale: can an agent reason like the African entrepreneur who owns the store?",
        ],
      },
      {
        heading: "What I have built so far",
        draft: "Say what works today, and how a message travels from WhatsApp to the agent and back.",
      },
      {
        heading: "What is not proven yet",
        body: [
          "Zurisale has not been piloted, so I make no claims about sales, time saved or customer satisfaction.",
          "The pilot has to answer one thing first: do customers get a useful reply, and does the owner trust what the agent said in her name?",
        ],
      },
    ],
  },
  {
    slug: "manya",
    name: "MANYA",
    status: "Exploring",
    role: "I led it from first idea to final pitch",
    summary:
      "Designed to help traders turn a dispute into an organised case, in Luganda or English. Winner, JLOS Hackathon 2026.",
    headline: "MANYA is designed to take a trader from a dispute to a clear next step.",
    facts: [
      { label: "For", value: "Traders and small businesses" },
      { label: "Recognition", value: "Winner and Most Creative Solution, JLOS Hackathon 2026" },
    ],
    image: {
      src: manya,
      alt: "Ahamada pitching MANYA with a microphone, beside a slide titled Three steps, from dispute to direction",
      caption: "Pitching MANYA at the JLOS Hackathon, 2026",
    },
    blocks: [
      {
        heading: "Three steps",
        list: [
          "Report. The trader describes what happened in Luganda or English, by voice or text.",
          "Document. Receipts, invoices, mobile money confirmations and messages are brought together in one case file.",
          "Resolve. The trader sees the possible paths, such as negotiation, mediation, arbitration or court.",
        ],
      },
      { heading: "The key decision", draft: "Describe one hard choice you made on MANYA, and why." },
      {
        heading: "What is not proven yet",
        body: [
          "MANYA won as a hackathon project and is now in exploration. It has not been released, and it would not replace a lawyer.",
        ],
      },
    ],
    gallery: [
      {
        src: trophyWinner,
        alt: "Justice Week 2026 hackathon trophy engraved Award of Excellence, Winner",
        caption: "Award of Excellence: Winner",
      },
      {
        src: trophyCreative,
        alt: "Justice Week 2026 hackathon trophy engraved Award of Excellence, Most Creative Solution",
        caption: "Award of Excellence: Most Creative Solution",
      },
    ],
  },
  {
    slug: "ferox-guardian",
    name: "Ferox Guardian",
    status: "Building the MVP",
    role: "Founder and technical lead",
    summary:
      "Designed to help health workers see which pregnant women face the highest malaria risk first. Second runner-up, AI Fest 2026.",
    headline: "I am building Ferox Guardian to help health workers see who needs attention first.",
    facts: [
      { label: "For", value: "Village health teams and health centres" },
      { label: "Recognition", value: "Second runner-up, AI Fest 2026 inter-university hackathon" },
    ],
    image: {
      src: ferox,
      alt: "Ahamada and two others holding the second runner-up cheque made out to team Ferox at AI Fest 2026",
      caption: "Second runner-up at AI Fest, American Center Kampala, 9 May 2026",
    },
    blocks: [
      {
        heading: "The problem",
        body: [
          "Malaria is especially dangerous in pregnancy, and a health centre cannot see everyone at once. Someone has to decide who comes first.",
        ],
      },
      {
        heading: "What the MVP does",
        list: [
          "It orders patients by malaria risk, so the most urgent cases appear first.",
          "It gives the health centre a dashboard with the reasons behind each priority.",
          "It includes a USSD simulator, to explore access from basic phones.",
        ],
      },
      { heading: "The key decision", draft: "Describe one hard choice you made on Ferox Guardian, and why." },
      {
        heading: "What is not proven yet",
        body: [
          "Ferox Guardian is still in development. It is not a medical device, and it does not replace a health worker's judgement.",
        ],
      },
    ],
  },
];

export const experiments = [
  { name: "Luganda-English commerce dataset", note: "Research in progress" },
  { name: "GAgric", note: "Earlier work" },
];

export const skills = [
  {
    group: "Software engineering",
    items: "Python, TypeScript, JavaScript, React, Next.js, Tailwind CSS, FastAPI, REST APIs",
  },
  {
    group: "AI and language",
    items: "LLM integration, embeddings, conversational AI, NLP, Hugging Face, scikit-learn",
  },
  { group: "Data", items: "PostgreSQL, SQLite, migrations with Alembic, dataset design and annotation" },
  { group: "Infrastructure", items: "Docker, Railway, Cloudflare R2, Git and GitHub, webhook security" },
];
