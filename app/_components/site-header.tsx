"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Shell from "./shell";

const tabs = [
  {
    href: "/about",
    label: "About",
    bg: "bg-yellow text-ink",
    rotate: "-rotate-2 hover:-rotate-3",
    offset: "translate-y-1",
    fontStyle: { fontFamily: "var(--font-slackey), cursive", fontWeight: 400 },
  },
  {
    href: "/designs",
    label: "Designs",
    bg: "bg-red text-white",
    rotate: "rotate-2 hover:rotate-3",
    offset: "-translate-y-1",
    fontStyle: { fontFamily: "var(--font-chelsea-market), cursive", fontWeight: 800 },
  },
];

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="w-full bg-blue text-white">
      <Shell>
        <div className="flex flex-col items-center pt-8 sm:pt-10 pb-8 sm:pb-10">
          <Link
            href="/"
            className="inline-flex flex-col items-center transition-opacity hover:opacity-90"
            aria-label="Fırat Pala — home"
          >
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.4em] text-white/70 uppercase">
              Portfolio
            </span>
            <span className="mt-3 inline-block anim-float">
              <Image
                src="/firat-pala-logo.png"
                alt="Fırat Pala"
                width={1194}
                height={792}
                priority
                className="h-20 sm:h-24 md:h-28 w-auto block"
              />
            </span>
          </Link>

          <nav className="mt-8 sm:mt-10" aria-label="Primary">
            <ul className="flex items-center gap-4 sm:gap-6">
              {tabs.map((tab) => {
                const active =
                  pathname === tab.href ||
                  pathname.startsWith(tab.href + "/");
                return (
                  <li key={tab.href}>
                    <Link
                      href={tab.href}
                      style={tab.fontStyle}
                      className={[
                        "inline-block px-6 sm:px-9 py-3 sm:py-4",
                        "text-xl sm:text-3xl uppercase tracking-wide",
                        "shadow-[6px_6px_0_0_rgba(0,0,0,0.25)]",
                        "transition-all duration-200",
                        "hover:shadow-[8px_8px_0_0_rgba(0,0,0,0.3)] hover:-translate-y-0.5",
                        tab.bg,
                        tab.rotate,
                        tab.offset,
                        active ? "ring-4 ring-white/80 ring-offset-4 ring-offset-blue" : "",
                      ].join(" ")}
                    >
                      {tab.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </Shell>
    </header>
  );
}
