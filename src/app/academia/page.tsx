import { PageHeader, PageIntro, Photo, RecordTable } from "@/components/ui";
import { degree, shortCourses, training } from "@/content/record";
import certificate from "@/images/certificate-umi.webp";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Academia",
  "Degree, training programmes and short courses completed or in progress.",
  "/academia",
);

export default function Academia() {
  return (
    <>
      <PageHeader />
      <main id="main">
        <PageIntro title="Academia">
          My degree comes first. The programmes and short courses below it are listed separately, with their status.
        </PageIntro>
        <section className="bg-panel">
          <div className="wrap section grid items-center gap-x-[72px] gap-y-9 lg:grid-cols-[1.3fr_1fr]">
            <div className="flex flex-col gap-3">
              <h2 className="h2 max-w-[13ch]">{degree.title}</h2>
              <p className="text-[21px]">{degree.place}</p>
            </div>
            <Photo
              onPanel
              src={certificate}
              alt="Ahamada shaking hands with an official while receiving his Management Innovation Challenge certificate"
              caption="Receiving the Management Innovation Challenge certificate, 2026"
              sizeClass="h-[360px] md:h-[460px]"
              position="58% 30%"
            />
          </div>
        </section>
        <section className="bg-record">
          <div className="wrap section flex flex-col gap-16">
            <div className="flex flex-col gap-8">
              <h2 className="h2">Training and programmes</h2>
              <RecordTable
                caption="Training and programmes"
                heads={["Programme", "Provider", "Focus", "When"]}
                rows={training}
              />
            </div>
            <div className="flex flex-col gap-8">
              <h2 className="h3">Short courses</h2>
              <RecordTable
                caption="Short courses"
                heads={["Course", "Provider", "Length", "When"]}
                rows={shortCourses}
              />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
