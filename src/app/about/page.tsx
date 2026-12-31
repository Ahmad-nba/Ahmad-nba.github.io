import Link from "next/link";
import { Draft, PageHeader, PageIntro, Photo, Split } from "@/components/ui";
import photo from "@/images/about.webp";
import { pageMeta, site } from "@/lib/site";

export const metadata = pageMeta(
  "About",
  "The story, direction and working approach of Ahamada Shamuran Mubiru, an engineering student and founder in Kampala.",
  "/about",
);

export default function About() {
  return (
    <>
      <PageHeader />
      <main id="main">
        <PageIntro title="I like to take an idea all the way through">
          I am a Computer and Communications Engineering student at Makerere University, working across applied AI,
          software, research and entrepreneurship.
        </PageIntro>
        <div className="wrap pb-6">
          <Photo
            src={photo}
            alt="Ahamada smiling outdoors in sunglasses, a cap and a light grey shirt"
            sizeClass="h-[440px] md:h-[640px]"
            position="50% 28%"
          />
        </div>
        <Split heading="Where I started">
          <p>I found my way into technology around the COVID lockdown, and I have been building since then.</p>
          <p>
            My first hackathon placing came with Ferox Guardian, as second runner-up. First place followed with
            MANYA.
          </p>
          <Draft>Add a sentence or two in your own words: what did you first try to build, and what kept you going?</Draft>
        </Split>
        <Split heading="How I work">
          <p>
            I stay with a project from the first idea to the pitch. I say what works, what does not, and what
            nobody knows yet.
          </p>
          <p>
            Every project on this site carries a status, so you can tell a finished thing from an experiment.
          </p>
        </Split>
        <Split heading="Where I am going">
          <p>
            In 2027 I want to move from theory to results: real products, used by real people, in African contexts.
          </p>
          <div className="flex flex-wrap gap-x-7">
            <Link href="/work" className="link">
              See my work
            </Link>
            <a href={`mailto:${site.email}`} className="link">
              Write to me
            </a>
          </div>
        </Split>
      </main>
    </>
  );
}
