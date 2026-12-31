import type { StaticImageData } from "next/image";
import ferox from "@/images/ferox-ai-fest.webp";
import manya from "@/images/manya-pitch.webp";
import trophyCreative from "@/images/trophy-creative.webp";
import trophyWinner from "@/images/trophy-winner.webp";

export type Status = "Building" | "Building the MVP" | "Exploring" | "Pilot" | "Deployed" | "Archived";

export type Block = {
  heading: string;
  body?: string[];
  list?: string[]; // numbered, for real sequences
  bullets?: string[];
  steps?: { title: string; text: string }[]; // a full-width flow
  points?: { title: string; text: string }[];
  rows?: { label: string; value: string }[];
  draft?: string;
};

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
      "Shop owners answer customers and collect orders by hand, one chat at a time. Zurisale lets customers find products and order in WhatsApp, while sellers manage it all on the web.",
    headline: "I am building a WhatsApp agent that sells the way the shop owner would.",
    facts: [
      { label: "For", value: "Small businesses that sell on WhatsApp" },
      { label: "Next", value: "A controlled pilot" },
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
        body: ["The backend turns a WhatsApp conversation into a reviewed, confirmed and saved order."],
        bullets: [
          "Customers search the catalogue with words or a photo, and get product images back in the chat.",
          "The assistant collects the items and a delivery location, then sends a summary to approve.",
          "Sellers open a web dashboard from a temporary link, with no password to remember.",
          "Customers get a message when the seller marks their order complete.",
          "A conversation can be passed to a person when it needs one.",
        ],
      },
      {
        heading: "How a message becomes an order",
        steps: [
          { title: "Arrive", text: "A customer writes on WhatsApp. Twilio delivers the message to the backend." },
          { title: "Check", text: "The backend confirms that it really came from Twilio, then saves it with any photo." },
          { title: "Understand", text: "The AI assistant reads the message and uses catalogue and order tools." },
          { title: "Guard", text: "Its reply is checked before sending, including prices and any claim that an order was placed." },
          { title: "Confirm", text: "The customer replies YES or NO to a summary. Ordinary code, not the AI, acts on that answer." },
        ],
      },
      {
        heading: "Decisions I would defend",
        points: [
          {
            title: "The AI cannot place an order.",
            text: "It can only prepare a draft. The customer's YES makes ordinary code check price and stock again before saving anything.",
          },
          {
            title: "One yes makes one order.",
            text: "The database allows a single order for each draft, so a repeated message does not create a second one.",
          },
          {
            title: "Two buyers should not both get the last item.",
            text: "Checking the stock and reducing it happen in one database step.",
          },
          {
            title: "Providers can be swapped.",
            text: "The language model, storage and search services sit behind common interfaces. That made it practical to change all three in July.",
          },
        ],
      },
      {
        heading: "How it progressed in 2026",
        rows: [
          { label: "March", value: "First commit, on the 31st" },
          { label: "April", value: "First working WhatsApp flow, then a rebuild around an AI agent with tools, guardrails and memory" },
          { label: "May", value: "Web access for sellers" },
          { label: "July", value: "Reliability and monitoring, new providers and order completion" },
          { label: "December", value: "Pilot preparation: security, password-free seller access and stricter order handling" },
        ],
      },
      {
        heading: "What it runs on",
        rows: [
          { label: "Backend", value: "Python and FastAPI" },
          { label: "Database", value: "PostgreSQL on Neon" },
          { label: "Messaging", value: "Twilio for WhatsApp" },
          { label: "AI", value: "Language models through OpenRouter, Voyage AI for image and text search" },
          { label: "Media", value: "Cloudflare R2" },
          { label: "Web app", value: "Next.js, React and Tailwind CSS" },
        ],
      },
      {
        heading: "What is not proven yet",
        body: [
          "Zurisale is being prepared for a controlled pilot. It has not been piloted, so I make no claims about customers, sales or time saved.",
          "On 31 December 2026 the backend tests gave 460 passes, 2 failures and 14 skipped. Both failures come from tests that need updating for a newer FastAPI version. These tests do not use live services, so real WhatsApp delivery still has to be proven.",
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
        bullets: [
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
