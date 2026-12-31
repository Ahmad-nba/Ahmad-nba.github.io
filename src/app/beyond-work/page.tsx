import { PageHeader, PageIntro, Photo } from "@/components/ui";
import basketball from "@/images/basketball.webp";
import golf from "@/images/golf-club.webp";
import marathon from "@/images/marathon-pack.webp";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Beyond work", "Running, basketball, golf and languages.", "/beyond-work");

export default function BeyondWork() {
  return (
    <>
      <PageHeader />
      <main id="main">
        <PageIntro title="Beyond work">
          I run, I play basketball and I like golf.
        </PageIntro>
        <div className="wrap grid items-end gap-x-10 gap-y-12 pb-20 md:grid-cols-12">
          <Photo
            className="md:col-span-7"
            src={golf}
            alt="Ahamada from behind, in a cap, at the front desk of the Uganda Golf Club"
            caption="Uganda Golf Club"
            sizeClass="h-[420px] md:h-[720px]"
            position="50% 12%"
          />
          <Photo
            className="md:col-span-5"
            src={marathon}
            alt="Fort City Marathon race pack for the 21 km distance, with a pair of headphones on top"
            caption="My race pack for the 21 km at the Fort City Marathon"
            sizeClass="aspect-[5/6] max-w-[495px]"
          />
          <Photo
            className="md:col-span-6"
            src={basketball}
            alt="Ahamada in mid-air, shooting a basketball on an outdoor court"
            caption="Basketball"
            sizeClass="aspect-[4/3] max-w-[620px]"
          />
          <section className="flex flex-col gap-5 md:col-span-6 md:pb-12">
            <h2 className="h3">Languages</h2>
            <dl className="border-t-2 border-heading">
              {[
                ["English", "Proficient"],
                ["French", "Beginner"],
              ].map(([l, p]) => (
                <div key={l} className="flex justify-between gap-6 border-b border-panel-line py-4">
                  <dt className="font-semibold">{l}</dt>
                  <dd>{p}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </main>
    </>
  );
}
