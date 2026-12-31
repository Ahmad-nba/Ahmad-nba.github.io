import Link from "next/link";
import { PageHeader, PageIntro } from "@/components/ui";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <PageHeader />
      <main id="main">
        <PageIntro title="This page is not here">The address may have changed, or it may have a typing mistake.</PageIntro>
        <div className="wrap flex flex-wrap items-center gap-x-7 gap-y-3 pb-32">
          <Link href="/" className="button">
            Go to the homepage
          </Link>
          <Link href="/work" className="link">
            See my work
          </Link>
        </div>
      </main>
    </>
  );
}
