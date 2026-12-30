"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useStore, type Mode } from "./store";

const links = [
  ["/", "Home"],
  ["/subjects", "Subjects"],
  ["/desk", "My desk"],
] as const;
const modes: [Mode, string][] = [
  ["student", "Student"],
  ["teacher", "Teacher"],
  ["researcher", "Researcher"],
];

export default function Header() {
  const path = usePathname();
  const { mode, setMode } = useStore();
  const bar = useRef<HTMLDivElement>(null);
  const current = path === "/course" ? "/subjects" : path;

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.width = `${max > 0 ? (100 * scrollY) / max : 0}%`;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [path]);

  return (
    <header>
      <div className="wrap">
        <Link className="brand" href="/">
          MindWeave
        </Link>
        <nav aria-label="Main">
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={current === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="modes" role="group" aria-label="Mode">
          <span className="pill" style={{ transform: `translateX(${modes.findIndex(([m]) => m === mode) * 100}%)` }} />
          {modes.map(([m, label]) => (
            <button key={m} aria-pressed={mode === m} onClick={() => setMode(m)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div id="progress" ref={bar} />
    </header>
  );
}
