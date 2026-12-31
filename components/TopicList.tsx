"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { lessonIds } from "@/lib/lessons";
import { topics } from "@/lib/topics";
import TopicActions from "./TopicActions";
import { useStore } from "./store";

export default function TopicList() {
  const wanted = useSearchParams().get("topic");
  const { update } = useStore();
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
                    {lessonIds.includes(t.id) ? (
                      <Link className="btn" href={`/course/${t.id}`}>
                        Learn in depth
                      </Link>
                    ) : (
                      <p className="soon">The full page for this topic is being written.</p>
                    )}
                  </div>
                </div>
              </div>
              <TopicActions id={t.id} title={t.title} />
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
