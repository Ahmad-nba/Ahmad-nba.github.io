import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Status } from "@/content/projects";
import type { Row } from "@/content/record";
import { site } from "@/lib/site";
import { MainNav } from "./MainNav";

/** Header for every page except the homepage, where the name is the hero. */
export function PageHeader() {
  return (
    <header className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-1 pt-5">
      <Link href="/" className="py-2.5 font-display text-[21px] font-semibold tracking-[-0.01em] text-heading">
        {site.name}
      </Link>
      <div className="w-full sm:w-auto">
        <MainNav />
      </div>
    </header>
  );
}

export function PageIntro({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="wrap flex flex-col gap-6 pt-14 pb-12 md:pt-24 md:pb-16">
      <h1 className="h1 max-w-[15ch]">{title}</h1>
      {children && <p className="lead max-w-[660px]">{children}</p>}
    </div>
  );
}

export function StatusLabel({ status }: { status: Status }) {
  const active = status !== "Exploring" && status !== "Archived";
  return (
    <span
      className={`inline-block px-[11px] py-2 text-[15px] leading-none font-semibold ${
        active ? "bg-maize text-bark" : "bg-panel text-ink"
      }`}
    >
      {status}
    </span>
  );
}

/** A real table on wide screens that becomes a readable stacked list on phones. */
export function RecordTable({
  rows,
  heads,
  caption,
  onPanel = false,
}: {
  rows: Row[];
  heads: [string, string, string, string];
  caption: string;
  onPanel?: boolean;
}) {
  const line = onPanel ? "border-panel-line" : "border-line";
  const soft = onPanel ? "text-soft-panel" : "text-soft";
  const cell = `block md:table-cell md:border-b md:py-[18px] md:pr-6 md:align-top ${line}`;
  return (
    <table className="block w-full text-left leading-normal md:table md:table-fixed">
      <caption className="sr-only">{caption}</caption>
      <thead className="sr-only md:not-sr-only md:table-header-group">
        <tr>
          {heads.map((h, i) => (
            <th
              key={h}
              scope="col"
              className={`border-b-2 border-heading pr-6 pb-3 text-[16px] font-medium ${soft} ${
                ["md:w-[28%]", "md:w-[28%]", "md:w-[24%]", "md:w-[20%]"][i]
              }`}
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="block border-t-2 border-heading md:table-row-group md:border-0">
        {rows.map((r) => (
          <tr key={r.what + r.where} className={`block border-b py-4 md:table-row md:border-0 ${line}`}>
            <th scope="row" className={`${cell} text-[18px] font-semibold md:text-[17px]`}>
              {r.what}
            </th>
            <td className={cell}>{r.where}</td>
            <td className={cell}>{r.detail}</td>
            <td className={`${cell} ${soft} md:pr-0 md:text-ink`}>{r.when}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Photo({
  src,
  alt,
  caption,
  className = "",
  sizeClass = "h-[300px] md:h-[500px]",
  position = "50% 50%",
  priority = false,
  onPanel = false,
}: {
  src: StaticImageData;
  alt: string;
  caption?: string;
  className?: string;
  sizeClass?: string;
  position?: string;
  priority?: boolean;
  onPanel?: boolean;
}) {
  return (
    <figure className={`flex flex-col gap-3 ${className}`}>
      <Image
        src={src}
        alt={alt}
        preload={priority}
        className={`w-full object-cover ${sizeClass}`}
        style={{ objectPosition: position }}
      />
      {caption && (
        <figcaption className={`text-[16px] leading-normal ${onPanel ? "text-soft-panel" : "text-soft"}`}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/** Heading on the left, content on the right. */
export function Split({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section className="wrap grid gap-x-[72px] gap-y-6 py-10 md:grid-cols-[2fr_3fr] md:py-[68px]">
      <h2 className="h2 !text-[clamp(30px,3.2vw,46px)]">{heading}</h2>
      <div className="flex max-w-[680px] flex-col gap-[18px] text-[19px] leading-[1.55] md:text-[20px]">
        {children}
      </div>
    </section>
  );
}

/**
 * A note to yourself about missing content. It shows only while you run
 * `npm run dev`. The published site never contains it.
 */
export function Draft({ children }: { children: ReactNode }) {
  if (process.env.NODE_ENV !== "development") return null;
  return (
    <p className="border-2 border-dashed border-maize p-4 text-[16px]">
      <strong>Only you can see this.</strong> {children}
    </p>
  );
}

export const isDev = process.env.NODE_ENV === "development";

export function SiteFooter() {
  return (
    <footer className="bg-band text-sky">
      <div className="wrap flex flex-col gap-14 pt-16 pb-10 md:gap-[72px] md:pt-24">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-9">
          <h2 className="max-w-[760px] font-display text-[clamp(36px,4.6vw,66px)] leading-[1.06] font-semibold tracking-[-0.025em]">
            Working on something that matters here? Write to me.
          </h2>
          <a href={`mailto:${site.email}`} className="button-maize">
            {site.email}
          </a>
        </div>
        <div className="flex flex-wrap justify-between gap-x-12 gap-y-3 border-t border-[#8a5f50] pt-6">
          <nav aria-label="More" className="flex flex-wrap gap-x-7 gap-y-1">
            {[
              ["/community", "Community"],
              ["/beyond-work", "Beyond work"],
            ].map(([href, label]) => (
              <Link key={href} href={href} className="py-2.5 underline underline-offset-4 hover:text-maize">
                {label}
              </Link>
            ))}
            {[
              [site.linkedin, "LinkedIn"],
              [site.github, "GitHub"],
            ].map(([href, label]) => (
              <a key={href} href={href} rel="me" className="py-2.5 underline underline-offset-4 hover:text-maize">
                {label}
              </a>
            ))}
          </nav>
          <p className="py-2.5">{site.place}</p>
        </div>
      </div>
    </footer>
  );
}
