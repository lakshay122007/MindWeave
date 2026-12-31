"use client";

import { useStore } from "./store";

/** "Studied" and bookmark buttons for one topic, each with undo. */
export default function TopicActions({ id, title }: { id: string; title: string }) {
  const { progress, update, toast } = useStore();
  const done = progress.done.includes(id);
  const saved = progress.saved.includes(id);

  const flip = (list: "done" | "saved", message: string) => {
    const had = progress[list].includes(id);
    const set = (on: boolean) => update((p) => ({ [list]: on ? [...p[list].filter((x) => x !== id), id] : p[list].filter((x) => x !== id) }));
    set(!had);
    toast(message, () => set(had));
  };

  return (
    <div className="actions">
      <button className="mark" aria-pressed={done} onClick={() => flip("done", `${title} ${done ? "unmarked" : "marked studied"}`)}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="m8 12.500 2.800 2.800L16.500 9.500" />
        </svg>
        {done ? "Studied" : "Mark studied"}
      </button>
      <button
        className="keep"
        aria-pressed={saved}
        aria-label={saved ? `Remove bookmark from ${title}` : `Bookmark ${title}`}
        title={saved ? "Bookmarked" : "Bookmark"}
        onClick={() => flip("saved", saved ? "Bookmark removed" : "Bookmarked on your desk")}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6.500 3.500h11v17l-5.500-4-5.500 4z" />
        </svg>
      </button>
    </div>
  );
}
