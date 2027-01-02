"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import TopicActions from "../TopicActions";
import { useStore } from "../store";

/** Each section is [id, short name]. A third entry starts a new group in the contents. */
type Props = { id: string; title: string; intro: string; sections: string[][]; reveal?: boolean; children: React.ReactNode };

/** The frame every topic page shares: title band, contents list and the reading column. */
export default function Shell({ id, title, intro, sections, reveal, children }: Props) {
  const { update } = useStore();
  const [at, setAt] = useState(sections[0][0]);
  const article = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const index = Math.max(0, sections.findIndex(([s]) => s === at));

  useEffect(() => {
    update((p) => ({ recent: [id, ...p.recent.filter((x) => x !== id)].slice(0, 4) }));
  }, [update, id]);

  // Highlights the section being read in the side list.
  useEffect(() => {
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setAt(e.target.id)), { rootMargin: "-30% 0px -60% 0px" });
    sections.forEach(([s]) => seen.observe(document.getElementById(s)!));
    return () => seen.disconnect();
  }, [sections]);

  // Text eases in as you reach it. Nothing is hidden unless this code runs.
  useEffect(() => {
    const el = article.current!;
    if (!reveal || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const show = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
          e.target.classList.add("seen");
          show.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -6% 0px" },
    );
    el.classList.add("reveal");
    el.querySelectorAll("section > *").forEach((child) => show.observe(child));
    return () => {
      show.disconnect();
      el.classList.remove("reveal");
    };
  }, [reveal]);

  const entries = sections.map(([s, label, group]) => (
    <li key={s}>
      {group && <b>{group}</b>}
      <a href={`#${s}`} aria-current={at === s || undefined}>
        {label}
      </a>
    </li>
  ));

  return (
    <>
      <div className="deep story">
        <div className={`wrap masthead${reveal ? " rise" : ""}`}>
          <Link className="back" href={`/course?topic=${id}`}>
            All topics
          </Link>
          <h1>{title}</h1>
          <p>{intro}</p>
          <TopicActions id={id} title={title} />
        </div>
      </div>
      <div className="wrap reader">
        <aside>
          <nav aria-label="On this page">
            <p className="where">
              Section {index + 1} of {sections.length}
              <span style={{ "--done": (index + 1) / sections.length } as React.CSSProperties} aria-hidden="true" />
            </p>
            <ol>{entries}</ol>
          </nav>
        </aside>
        {/* Phones have no side list, so the same contents sit in a menu that stays in reach. */}
        <details className="jump" ref={menu}>
          <summary>
            <span>{sections[index][1]}</span>
            <small>
              {index + 1} of {sections.length}
            </small>
          </summary>
          <ol onClick={() => (menu.current!.open = false)}>{entries}</ol>
        </details>
        <article ref={article}>{children}</article>
      </div>
    </>
  );
}

export function Quiz({ items }: { items: { q: string; options: string[]; answer: number }[] }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  return (
    <>
      {items.map((item, i) => (
        <fieldset key={item.q}>
          <legend>{item.q}</legend>
          <div className="picks">
            {item.options.map((option, j) => (
              <button
                key={option}
                className={answers[i] === undefined ? "" : j === item.answer ? "right" : answers[i] === j ? "wrong" : ""}
                aria-pressed={answers[i] === j}
                onClick={() => setAnswers((a) => (a[i] === undefined ? { ...a, [i]: j } : a))}
              >
                {option}
              </button>
            ))}
          </div>
          <p role="status">{answers[i] !== undefined && (answers[i] === item.answer ? "Correct." : `Not quite. The answer is “${item.options[item.answer]}”.`)}</p>
        </fieldset>
      ))}
      {Object.keys(answers).length === items.length && (
        <p className="formula">
          {items.filter((item, i) => answers[i] === item.answer).length} of {items.length} correct.{" "}
          <button className="text inline" onClick={() => setAnswers({})}>
            Try again
          </button>
        </p>
      )}
    </>
  );
}
