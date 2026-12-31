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
  const { mode, setMode, theme, toggleTheme } = useStore();
  const head = useRef<HTMLElement>(null);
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

  // Dark sections slide up behind the floating bar, so they need its height.
  useEffect(() => {
    const el = head.current!;
    const sizes = new ResizeObserver(() => document.documentElement.style.setProperty("--head", `${el.offsetHeight}px`));
    sizes.observe(el);
    return () => sizes.disconnect();
  }, []);

  return (
    <header ref={head}>
      <div className="wrap">
        <div className="bar">
          <Link className="brand" href="/" aria-label="MindWeave home">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M2 8c4-5 6 5 10 0s6 5 10 0" />
              <path d="M2 16c4-5 6 5 10 0s6 5 10 0" />
              <path d="M8 3v18M16 3v18" />
            </svg>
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
          <button
            className="theme"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <mask id="bite">
                <rect width="24" height="24" fill="#fff" />
                <circle className="bite" cx="25" cy="3" r="7" fill="#000" />
              </mask>
              <circle className="orb" cx="12" cy="12" r="5" mask="url(#bite)" />
              <path
                className="rays"
                d="M12 1.500v3M12 19.500v3M1.500 12h3M19.500 12h3M4.600 4.600l2.100 2.100M17.300 17.300l2.100 2.100M4.600 19.400l2.100-2.100M17.300 6.700l2.100-2.100"
              />
            </svg>
          </button>
          <div className="track">
            <div id="progress" ref={bar} />
          </div>
        </div>
      </div>
    </header>
  );
}
