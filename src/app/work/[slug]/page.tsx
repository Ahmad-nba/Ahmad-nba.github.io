import { notFound } from "next/navigation";
import Link from "next/link";
import { ChatCompare } from "@/components/ChatCompare";
import { Draft, PageHeader, Photo, Split, StatusLabel, isDev } from "@/components/ui";
import { ZurisaleLogo } from "@/components/ZurisaleLogo";
import { projects, type Block } from "@/content/projects";
import { pageMeta } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? pageMeta(p.name, p.summary, `/work/${slug}`) : {};
}

function BlockView({ block }: { block: Block }) {
  // A section with nothing written yet stays out of the published site.
  const { body, list, bullets, steps, points, rows } = block;
  if (!(body || list || bullets || steps || points || rows) && !isDev) return null;

  if (steps)
    return (
      <section className="bg-record">
        <div className="wrap section flex flex-col gap-9 md:gap-12">
          <h2 className="h2 !text-[clamp(30px,3.2vw,46px)]">{block.heading}</h2>
          <ol className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-2 border-t-2 border-heading pt-4">
                <h3 className="font-display text-[24px] leading-tight font-semibold text-heading">
                  {i + 1}. {s.title}
                </h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );

  return (
    <Split heading={block.heading}>
      {block.body?.map((t) => <p key={t}>{t}</p>)}
      {block.list && (
        <ol className="flex list-decimal flex-col gap-3 pl-6 marker:font-semibold marker:text-heading">
          {block.list.map((t) => (
            <li key={t} className="pl-1.5">
              {t}
            </li>
          ))}
        </ol>
      )}
      {bullets && (
        <ul className="flex list-disc flex-col gap-3 pl-6 marker:text-heading">
          {bullets.map((t) => (
            <li key={t} className="pl-1.5">
              {t}
            </li>
          ))}
        </ul>
      )}
      {points && (
        <dl className="flex flex-col gap-7">
          {points.map((x) => (
            <div key={x.title}>
              <dt className="font-semibold">{x.title}</dt>
              <dd className="mt-1">{x.text}</dd>
            </div>
          ))}
        </dl>
      )}
      {rows && (
        <dl className="border-t-2 border-heading text-[17px]">
          {rows.map((x) => (
            <div key={x.label} className="grid gap-x-8 border-b border-panel-line py-3.5 sm:grid-cols-[120px_1fr]">
              <dt className="font-semibold">{x.label}</dt>
              <dd>{x.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {block.draft && <Draft>{block.draft}</Draft>}
    </Split>
  );
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];
  const isZurisale = p.slug === "zurisale";

  return (
    <>
      <PageHeader />
      <main id="main">
        <div className="wrap pt-8 md:pt-10">
          {isZurisale ? (
            <div className="flex h-[300px] items-center justify-center bg-night md:h-[560px]">
              <ZurisaleLogo className="w-[min(74%,750px)]" />
            </div>
          ) : (
            p.image && (
              <Photo
                src={p.image.src}
                alt={p.image.alt}
                caption={p.image.caption}
                className="max-w-[948px]"
                sizeClass="h-auto"
                priority
              />
            )
          )}
        </div>
        <div className="wrap grid items-start gap-x-[72px] gap-y-9 py-12 md:py-16 lg:grid-cols-[1.7fr_1fr]">
          <h1 className="h2">{p.headline}</h1>
          <dl className="grid grid-cols-[auto_1fr] items-baseline gap-x-7 gap-y-3.5">
            <dt className="text-soft">Project</dt>
            <dd>{p.name}</dd>
            <dt className="text-soft">Status</dt>
            <dd>
              <StatusLabel status={p.status} />
            </dd>
            <dt className="text-soft">My role</dt>
            <dd>{p.role}</dd>
            {p.facts.map((f) => (
              <div key={f.label} className="contents">
                <dt className="text-soft">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <BlockView block={p.blocks[0]} />
        {isZurisale && <ChatCompare />}
        {p.gallery && (
          <section className="bg-record">
            <div className="wrap section grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr]">
              <h2 className="h2 !text-[clamp(30px,3.2vw,46px)] sm:col-span-2 lg:col-span-1">Two awards</h2>
              {p.gallery.map((g) => (
                <Photo key={g.caption} {...g} sizeClass="aspect-[3/4]" />
              ))}
            </div>
          </section>
        )}
        {p.blocks.slice(1).map((b) => (
          <BlockView key={b.heading} block={b} />
        ))}
        <div className="wrap flex flex-wrap justify-between gap-x-10 pt-4 pb-16">
          <Link href="/work" className="link">
            All projects
          </Link>
          <Link href={`/work/${next.slug}`} className="link">
            Next: {next.name}
          </Link>
        </div>
      </main>
    </>
  );
}
