import { PageHeader, PageIntro } from "@/components/ui";
import { pageMeta, site } from "@/lib/site";

export const metadata = pageMeta("Contact", "Email, LinkedIn and GitHub for Ahamada Shamuran Mubiru.", "/contact");

export default function Contact() {
  return (
    <>
      <PageHeader />
      <main id="main">
        <PageIntro title="Tell me what you are working on">
          Email is the best way to reach me about a project, a talk, research or a role.
        </PageIntro>
        <div className="wrap flex flex-col items-start gap-6 pb-28 md:pb-40">
          <a href={`mailto:${site.email}`} className="link text-[clamp(19px,3.4vw,44px)] [overflow-wrap:anywhere]">
            {site.email}
          </a>
          <div className="flex flex-wrap gap-x-8 text-[19px]">
            <a href={site.linkedin} rel="me" className="link">
              LinkedIn
            </a>
            <a href={site.github} rel="me" className="link">
              GitHub
            </a>
          </div>
          <p className="text-soft">{site.place}</p>
        </div>
      </main>
    </>
  );
}
