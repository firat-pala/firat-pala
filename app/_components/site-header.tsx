"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import TagText from "./tag-text";

// Side-by-side tags lean opposite ways: red +2°, yellow −2°, red +2°.
const tabs = [
  { href: "/videos", label: "VİDEOLAR", tone: "tag--red" },
  { href: "/about", label: "HAKKIMDA", tone: "tag--yellow" },
  { href: "/designs", label: "TASARIMLAR", tone: "tag--red" },
];

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="band-top">
      <div className="pattern" />
      <div
        className="relative flex flex-col items-center px-4"
        style={{ paddingTop: 36, paddingBottom: "calc(34px + var(--cut))" }}
      >
        <Link
          href="/"
          className="flex flex-col items-center gap-3 no-underline"
          aria-label="Fırat Pala — ana sayfa"
        >
          <span className="eyebrow text-[11px] text-white/80">Portfolyo</span>
          <Image
            src="/firat-pala-logo.png"
            alt="Fırat Pala"
            width={1194}
            height={792}
            priority
            className="anim-float block w-auto"
            style={{ height: "clamp(84px, 7vw, 124px)" }}
          />
        </Link>

        <nav aria-label="Ana menü" className="mt-[34px]">
          <ul className="flex flex-wrap justify-center gap-[clamp(14px,1.6vw,24px)]">
            {tabs.map((tab) => {
              const active =
                pathname === tab.href || pathname.startsWith(tab.href + "/");
              return (
                <li key={tab.href}>
                  <Link
                    href={tab.href}
                    aria-current={active ? "page" : undefined}
                    className={`tag ${tab.tone} ${active ? "tag--current" : ""}`}
                    style={{
                      fontSize: "clamp(18px, 1.65vw, 30px)",
                      padding: "16px clamp(18px, 2vw, 36px)",
                    }}
                  >
                    <TagText text={tab.label} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
