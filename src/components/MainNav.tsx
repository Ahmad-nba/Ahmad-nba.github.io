"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";

export function MainNav() {
  const path = usePathname();
  return (
    <nav
      aria-label="Main"
      className="grid grid-cols-[auto_auto_auto_auto] items-center justify-between gap-x-3 text-[16px] font-medium sm:flex sm:flex-wrap sm:justify-start sm:gap-x-5 xl:gap-x-8"
    >
      {mainNav.map(({ href, label }) => {
        const here = path === href || path.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            aria-current={here ? "page" : undefined}
            className={`py-2.5 decoration-2 underline-offset-[6px] transition-colors duration-200 hover:text-link ${
              here ? "underline" : label === "Contact" ? "text-link underline decoration-1" : ""
            }`}
          >
            {label}
          </Link>
        );
      })}
      <ThemeToggle className="col-start-4 row-start-1 -mr-2.5 sm:mr-0 sm:-ml-3" />
    </nav>
  );
}
