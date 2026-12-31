import { FeatureProject, ProjectCard } from "@/components/ProjectCard";
import { Draft, PageHeader, PageIntro } from "@/components/ui";
import { experiments, projects, skills } from "@/content/projects";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Work",
  "Zurisale, MANYA, Ferox Guardian and earlier experiments, each with its real status.",
  "/work",
);

export default function Work() {
  const [lead, ...others] = projects;
  return (
    <>
      <PageHeader />
      <main id="main">
        <PageIntro title="Work">
          Three projects I founded or led, each with its real status. None is presented as more finished than it is.
        </PageIntro>
        <div className="wrap flex flex-col gap-12 pb-20 md:pb-28">
          <h2 className="sr-only">Main projects</h2>
          <FeatureProject project={lead} />
          <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
            {others.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
        <section className="bg-record">
          <div className="wrap section grid gap-x-[72px] gap-y-16 lg:grid-cols-[1fr_1.6fr]">
            <div className="flex flex-col gap-6">
              <h2 className="h3">Experiments and earlier work</h2>
              <ul className="border-t-2 border-heading">
                {experiments.map((e) => (
                  <li key={e.name} className="border-b border-line py-4">
                    <p className="text-[18px] font-semibold">{e.name}</p>
                    <p className="text-soft">{e.note}</p>
                  </li>
                ))}
              </ul>
              <Draft>Add one line on what GAgric does, and a link to the dataset if it is public.</Draft>
            </div>
            <div className="flex flex-col gap-6">
              <h2 className="h3">What I work with</h2>
              <dl className="border-t-2 border-heading">
                {skills.map((s) => (
                  <div key={s.group} className="grid gap-x-8 gap-y-1 border-b border-line py-4 sm:grid-cols-[1fr_2fr]">
                    <dt className="font-semibold">{s.group}</dt>
                    <dd>{s.items}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
