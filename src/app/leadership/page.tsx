import { Draft, PageHeader, PageIntro, Photo, RecordTable } from "@/components/ui";
import { recognition, roles, talks } from "@/content/record";
import podium from "@/images/challenge-podium.webp";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Leadership",
  "Roles, awards and talks, with dates.",
  "/leadership",
);

export default function Leadership() {
  return (
    <>
      <PageHeader />
      <main id="main">
        <PageIntro title="Leadership and recognition">
          The roles I hold, the results my teams have earned, and where I have spoken.
        </PageIntro>
        <section className="bg-record">
          <div className="wrap section flex flex-col gap-16">
            <div className="flex flex-col gap-8">
              <h2 className="h3">Roles</h2>
              <RecordTable caption="Roles" heads={["Role", "Organisation", "Detail", "When"]} rows={roles} />
              {roles.map((r) => (
                <Draft key={r.where}>
                  {r.where}: {r.draft}
                </Draft>
              ))}
            </div>
            <div className="flex flex-col gap-8">
              <h2 className="h3">Awards</h2>
              <RecordTable caption="Awards" heads={["Result", "Where", "Project", "When"]} rows={recognition} />
            </div>
            <div className="flex flex-col gap-8">
              <h2 className="h3">Talks</h2>
              <RecordTable caption="Talks" heads={["Role", "Where", "Topic", "When"]} rows={talks} />
            </div>
          </div>
        </section>
        <div className="wrap section">
          <Photo
            src={podium}
            alt="Ahamada making a point at a podium with one finger raised"
            caption="Speaking at the Management Innovation Challenge, Uganda Management Institute"
            className="max-w-[760px]"
            sizeClass="h-auto"
          />
        </div>
      </main>
    </>
  );
}
