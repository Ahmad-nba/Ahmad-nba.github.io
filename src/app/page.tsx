import Image from "next/image";
import Link from "next/link";
import { MainNav } from "@/components/MainNav";
import { FeatureProject, ProjectCard } from "@/components/ProjectCard";
import { Photo, RecordTable } from "@/components/ui";
import { projects } from "@/content/projects";
import { degree, recognition, roles, talks, training } from "@/content/record";
import certificate from "@/images/certificate-umi.webp";
import portrait from "@/images/portrait.webp";
import speaking from "@/images/speaking-umi.webp";
import { site } from "@/lib/site";

const now = [
  ["Building", "Zurisale, an AI commerce agent on WhatsApp"],
  ["Exploring", "Luganda-English language technology"],
  ["Leading", "Makerere AWS Builders Club, as Co\u2011Lead"],
  ["Studying", "Computer and Communications Engineering, Makerere"],
];

export default function Home() {
  const [lead, ...others] = projects;
  return (
    <main>
      <div className="wrap grid gap-x-14 lg:grid-cols-[1fr_minmax(380px,39%)]">
        <div className="flex flex-col gap-9 pt-4 pb-4 lg:gap-14 lg:pt-7 lg:pb-14">
          <header>
            <MainNav />
          </header>
          <div id="main" className="flex flex-col gap-9 lg:gap-14">
            <h1 className="name">
              Ahamada
              <br />
              Shamuran
              <br />
              Mubiru
            </h1>
            <div className="flex max-w-[640px] flex-col gap-7">
              <p className="lead">{site.intro}</p>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
                <a href="#work" className="button">
                  See my work
                </a>
                <Link href="/about" className="link">
                  Read my story
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="relative mt-8 h-[440px] bg-panel sm:h-[560px] lg:mt-0 lg:h-auto lg:min-h-[480px]">
          <Image
            src={portrait}
            alt="Ahamada smiling, in a white open-collar shirt"
            preload
            fill
            className="object-cover object-[50%_40%]"
          />
        </div>
      </div>

        <section aria-label="What I am doing now" className="bg-band text-sky">
          <dl className="wrap grid gap-x-10 gap-y-8 py-11 sm:grid-cols-2 lg:grid-cols-4">
            {now.map(([label, text]) => (
              <div key={label}>
                <dt className="font-semibold text-maize">{label}</dt>
                <dd className="mt-1 text-[19px] leading-[1.42]">{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="work" className="wrap section flex flex-col gap-10 md:gap-12">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            <h2 className="h2">Selected work</h2>
            <Link href="/work" className="link">
              All projects
            </Link>
          </div>
          <FeatureProject project={lead} />
          <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
            {others.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </section>

        <section className="bg-panel">
          <div className="wrap section grid items-start gap-x-[72px] gap-y-9 lg:grid-cols-[1.75fr_1fr]">
            <div className="flex flex-col gap-9 md:gap-11">
              <h2 className="h2">Academia</h2>
              <div className="flex flex-col gap-2">
                <h3 className="h3 max-w-[560px]">{degree.title}</h3>
                <p className="text-[19px]">{degree.place}</p>
              </div>
              <div className="flex flex-col gap-[18px]">
                <h3 className="text-[21px] leading-snug font-semibold">Training and programmes</h3>
                <RecordTable
                  onPanel
                  caption="Training and programmes"
                  heads={["Programme", "Provider", "Focus", "When"]}
                  rows={training.slice(0, 4)}
                />
                <Link href="/academia" className="link self-start">
                  All training and courses
                </Link>
              </div>
            </div>
            <Photo
              onPanel
              src={certificate}
              alt="Ahamada shaking hands with an official while receiving his Management Innovation Challenge certificate"
              caption="Receiving the Management Innovation Challenge certificate, 2026"
              sizeClass="h-[360px] md:h-[560px]"
              position="58% 50%"
            />
          </div>
        </section>

        <section className="bg-record">
          <div className="wrap section flex flex-col gap-9">
            <h2 className="h2">Leadership and recognition</h2>
            <RecordTable
              caption="Leadership and recognition"
              heads={["Role or result", "Where", "For", "When"]}
              rows={[...recognition, ...roles, ...talks]}
            />
          </div>
        </section>

        <section className="wrap section grid items-center gap-x-[72px] gap-y-12 lg:grid-cols-2">
          <div className="flex flex-col items-start gap-7">
            <h2 className="h2 !font-medium !leading-[1.16]">
              Can an AI agent reason like the African entrepreneur who owns the store?
            </h2>
            <p className="max-w-[580px] text-[19px]">
              That question connects my engineering, my products and my research into how people really speak and
              trade, often in Luganda and English at once.
            </p>
            <Link href="/thinking" className="link">
              See what I am researching
            </Link>
          </div>
          <Photo
            src={speaking}
            alt="Ahamada speaking into a microphone at a podium, one hand raised"
            caption="Speaking at the Management Innovation Challenge, Uganda Management Institute"
            position="40% 50%"
          />
        </section>
    </main>
  );
}
