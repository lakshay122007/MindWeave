"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { topics } from "@/lib/topics";
import { useStore } from "./store";

export default function TopicList() {
  const wanted = useSearchParams().get("topic");
  const { progress, update, toast } = useStore();
  const [filter, setFilter] = useState("");
  const [open, setOpen] = useState<string[]>([]);
  const q = filter.toLowerCase().trim();
  const visible = topics.filter((t) => !q || [t.title, t.summary, t.keywords, ...t.ideas.flat()].join(" ").toLowerCase().includes(q));

  const remember = useCallback(
    (id: string) => update((p) => ({ recent: [id, ...p.recent.filter((x) => x !== id)].slice(0, 4) })),
    [update],
  );

  // A link such as /course?topic=memory opens that topic and scrolls to it.
  useEffect(() => {
    if (!wanted || !topics.some((t) => t.id === wanted)) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen((o) => (o.includes(wanted) ? o : [...o, wanted]));
    const timer = setTimeout(() => {
      document.getElementById(`row-${wanted}`)?.scrollIntoView();
      remember(wanted);
    }, 60);
    return () => clearTimeout(timer);
  }, [wanted, remember]);

  const toggleOpen = (id: string) => {
    if (!open.includes(id)) remember(id);
    setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
  };

  const toggle = (list: "done" | "saved", id: string, message: string) => {
    const had = progress[list].includes(id);
    const set = (on: boolean) => update((p) => ({ [list]: on ? [...p[list].filter((x) => x !== id), id] : p[list].filter((x) => x !== id) }));
    set(!had);
    toast(message, () => set(had));
  };

  return (
    <section className="block" id="topics">
      <div className="wrap">
        <h2>Thirteen topics, in a sensible order</h2>
        <p className="lead">Start at the top if you are new, or jump to whatever you are curious about.</p>
        <div className="find">
          <input type="search" placeholder="Filter these topics" aria-label="Filter topics" value={filter} onChange={(e) => setFilter(e.target.value)} />
        </div>
        {visible.map((t) => {
          const isOpen = open.includes(t.id);
          const done = progress.done.includes(t.id);
          const saved = progress.saved.includes(t.id);
          return (
            <div className={`row${isOpen ? " open" : ""}`} id={`row-${t.id}`} key={t.id}>
              <div className="num">{topics.indexOf(t) + 1}</div>
              <div>
                <button className="title" aria-expanded={isOpen} onClick={() => toggleOpen(t.id)}>
                  {t.title}
                </button>
                <div className="more">
                  <div>
                    <p>
                      <b>{t.question}</b>
                    </p>
                    <p>{t.summary}</p>
                    <dl>
                      {t.ideas.map(([term, meaning]) => (
                        <div className="pair" key={term}>
                          <dt>{term}</dt>
                          <dd>{meaning}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
              <div className="side">
                <label>
                  <input type="checkbox" checked={done} onChange={() => toggle("done", t.id, `${t.title} ${done ? "unmarked" : "marked studied"}`)} />
                  Studied
                </label>
                <button className="text" onClick={() => toggle("saved", t.id, saved ? "Removed from saved" : "Saved to your desk")}>
                  {saved ? "Saved" : "Save for later"}
                </button>
              </div>
            </div>
          );
        })}
        {!visible.length && (
          <p>
            No topic here mentions that.{" "}
            <button className="text" onClick={() => setFilter("")}>
              Clear the filter
            </button>
          </p>
        )}
      </div>
    </section>
  );
}
