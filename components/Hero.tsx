"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { searchTopics, suggestWord } from "@/lib/search";
import DotField from "./DotField";
import Threads from "./Threads";
import { useStore } from "./store";

const copy = {
  student: ["What do you want to understand?", "Type it in everyday words. You need no background in psychology to begin."],
  teacher: ["What are you teaching next?", "Search a topic to see how it is explained. Class tools are planned."],
  researcher: ["What do you want to find out?", "Search a topic to see how it is explained. Study tools are planned."],
};

/** Lets other parts of the home page put a word into the search box. */
export const askSearch = (word: string) => dispatchEvent(new CustomEvent("ask-search", { detail: word }));

export default function Hero() {
  const { mode } = useStore();
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const lines = useRef<SVGSVGElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState(0);
  const hits = searchTopics(query);
  const asking = query.trim().length > 1;
  const near = asking && !hits.length ? suggestWord(query) : null;

  const ask = (word: string) => {
    setQuery(word);
    setPicked(0);
    setOpen(true);
    scrollTo({ top: 0 });
    input.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    const onAsk = (e: Event) => ask((e as CustomEvent<string>).detail);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "/" && !(document.activeElement instanceof HTMLInputElement)) {
        e.preventDefault();
        scrollTo({ top: 0 });
        input.current?.focus({ preventScroll: true });
      }
    };
    const onScroll = () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches || !lines.current) return;
      lines.current.style.transform = `translateY(${Math.min(scrollY, 900) * 0.18}px)`;
    };
    addEventListener("ask-search", onAsk);
    addEventListener("keydown", onKey);
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("ask-search", onAsk);
      removeEventListener("keydown", onKey);
      removeEventListener("scroll", onScroll);
    };
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") return setQuery("");
    if (!hits.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setPicked((p) => (p + (e.key === "ArrowDown" ? 1 : -1) + hits.length) % hits.length);
    }
    if (e.key === "Enter") router.push(`/course?topic=${hits[picked].topic.id}`);
  };

  return (
    <section className="deep hero">
      <Threads svg={lines} />
      <DotField place="hero" shape={asking && hits.length ? hits[picked].topic.figure : "question"} />
      <div className="wrap">
        <div className="col">
          <h1>{copy[mode][0]}</h1>
          <p>{copy[mode][1]}</p>
          <div className="search" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
            <div className="field">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="m15.5 15.5 5 5" />
              </svg>
              <input
                ref={input}
                type="search"
                role="combobox"
                autoComplete="off"
                aria-label="Search psychology topics"
                aria-controls="results"
                aria-expanded={open && asking}
                placeholder="Try memory, stress or dreams"
                value={query}
                onFocus={() => setOpen(true)}
                onKeyDown={onKeyDown}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPicked(0);
                  setOpen(true);
                  if (innerWidth < 760) e.target.scrollIntoView({ block: "start" });
                }}
              />
              <kbd title="Press / to search">/</kbd>
              <button
                type="button"
                aria-label="Open topic"
                onClick={() => (hits.length ? router.push(`/course?topic=${hits[picked].topic.id}`) : input.current?.focus())}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 12h15M13 5.5 19.500 12 13 18.500" />
                </svg>
              </button>
            </div>
            {open && asking && (
              <div className="results" id="results" role="listbox">
                {hits.map((hit, i) => (
                  <Link
                    key={hit.topic.id}
                    role="option"
                    aria-selected={i === picked}
                    className={i === picked ? "on" : ""}
                    href={`/course?topic=${hit.topic.id}`}
                  >
                    <b>{hit.topic.title}</b>
                    <small>{hit.why}</small>
                  </Link>
                ))}
                {!hits.length && (
                  <div>
                    No topic matches &quot;{query}&quot; yet.{" "}
                    {near ? (
                      <>
                        Did you mean{" "}
                        <button className="text inline" onClick={() => ask(near)}>
                          {near}
                        </button>
                        ?
                      </>
                    ) : (
                      <>
                        Try a simpler word, or <Link href="/subjects">browse the subjects</Link>.
                      </>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
          <div className="try">
            <span>Popular</span>
            {["forgetting", "sleep", "illusions", "anxiety"].map((w) => (
              <button key={w} className="chip" onClick={() => ask(w)}>
                {w}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
