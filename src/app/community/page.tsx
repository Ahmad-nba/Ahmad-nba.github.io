import type { StaticImageData } from "next/image";
import { PageHeader, PageIntro, Photo } from "@/components/ui";
import stage from "@/images/ai-fest-stage.webp";
import dsa from "@/images/dsa-kampala.webp";
import pydata from "@/images/pydata-poster.webp";
import umi from "@/images/speaking-umi.webp";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Community",
  "Talks, hackathons and events in Uganda's technology community.",
  "/community",
);

type Event = { title: string; role: string; when: string; text: string; src: StaticImageData; alt: string; contain?: boolean };

const events: Event[] = [
  {
    title: "PyData Kampala, March meetup",
    role: "Speaker",
    when: "27 March 2026",
    text: "A beginner session on linear regression with Python and scikit-learn: choosing a method, and the maths behind it. Held at UniPod, Makerere University.",
    src: pydata,
    alt: "PyData Kampala March meetup poster naming Ahamada Shamuran as speaker, on linear regression using Python and scikit-learn",
    contain: true,
  },
  {
    title: "AI Fest, inter-university hackathon",
    role: "Second runner-up with team Ferox",
    when: "9 May 2026",
    text: "Where Ferox Guardian was presented and placed third. Held at the American Center, Kampala.",
    src: stage,
    alt: "Ahamada and teammates on stage at AI Fest 2026 holding the second runner-up cheque",
  },
  {
    title: "Management Innovation Challenge",
    role: "Participant",
    when: "25 August to 24 September 2026",
    text: "Run by the Uganda Management Institute with the Makerere Innovation and Incubation Center.",
    src: umi,
    alt: "Ahamada speaking into a microphone at a podium",
  },
  {
    title: "DSA 2026 Kampala, summer school and workshops",
    role: "Attended",
    when: "2026",
    text: "A gathering of data scientists from across Africa, hosted at Makerere University.",
    src: dsa,
    alt: "Ahamada and another attendee in front of the DSA 2026 Kampala banner at Makerere University",
  },
];

export default function Community() {
  return (
    <>
      <PageHeader />
      <main id="main">
        <PageIntro title="Community">
          Rooms I have spoken in, competed in and learned in. Each entry says which.
        </PageIntro>
        <div className="wrap grid gap-x-10 gap-y-16 pb-24 md:grid-cols-2 md:gap-y-20 md:pb-32">
          {events.map((e) => (
            <article key={e.title} className="flex flex-col gap-5">
              <Photo
                src={e.src}
                alt={e.alt}
                sizeClass={`h-[300px] md:h-[440px] ${e.contain ? "bg-[#f1f2f4] !object-contain" : ""}`}
              />
              <div className="flex flex-col gap-2">
                <h2 className="h3">{e.title}</h2>
                <p className="font-semibold">{e.role}</p>
                <p className="text-soft">{e.when}</p>
                <p className="max-w-[560px]">{e.text}</p>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
