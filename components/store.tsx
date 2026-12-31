"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { repaint, spread, glide, type Point } from "@/lib/repaint";

export type Mode = "student" | "teacher" | "researcher";
export type Theme = "light" | "dark";
export type Progress = { done: string[]; saved: string[]; recent: string[]; span: number; stroop: number | null };

const empty: Progress = { done: [], saved: [], recent: [], span: 0, stroop: null };
const KEY = "mindweave";

type Store = {
  progress: Progress;
  update: (change: (p: Progress) => Partial<Progress>) => void;
  mode: Mode;
  setMode: (m: Mode) => void;
  theme: Theme;
  toggleTheme: (from: Point) => void;
  toast: (message: string, undo?: () => void) => void;
};

const Context = createContext<Store | null>(null);

export function useStore() {
  const store = useContext(Context);
  if (!store) throw new Error("useStore needs StoreProvider");
  return store;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<Progress>(empty);
  const [loaded, setLoaded] = useState(false);
  const [mode, pickMode] = useState<Mode>("student");
  const [theme, setTheme] = useState<Theme>("light");
  const [note, setNote] = useState<{ message: string; undo?: () => void } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Saved progress lives in the browser, so it can only be read after the page mounts.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved) setProgress({ ...empty, ...JSON.parse(saved) });
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(progress));
    } catch {}
  }, [progress, loaded]);

  // The theme is put on <body> before the first paint (see app/layout.tsx).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(document.body.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  const setMode = useCallback(
    (next: Mode) => {
      if (next === mode) return;
      repaint(() => {
        flushSync(() => pickMode(next));
        document.body.dataset.mode = next;
      }, glide);
    },
    [mode],
  );

  const toggleTheme = useCallback(
    (from: Point) => {
      const next: Theme = theme === "dark" ? "light" : "dark";
      repaint(() => {
        flushSync(() => setTheme(next));
        document.body.dataset.theme = next;
        try {
          localStorage.setItem("mindweave-theme", next);
        } catch {}
      }, spread(from));
    },
    [theme],
  );

  const update = useCallback((change: (p: Progress) => Partial<Progress>) => {
    setProgress((p) => ({ ...p, ...change(p) }));
  }, []);

  const toast = useCallback((message: string, undo?: () => void) => {
    clearTimeout(timer.current);
    setNote({ message, undo });
    timer.current = setTimeout(() => setNote(null), 5000);
  }, []);

  return (
    <Context.Provider value={{ progress, update, mode, setMode, theme, toggleTheme, toast }}>
      {children}
      <div id="toast" role="status" className={note ? "on" : ""}>
        <span>{note?.message}</span>
        {note?.undo && (
          <button
            onClick={() => {
              note.undo?.();
              setNote(null);
            }}
          >
            Undo
          </button>
        )}
      </div>
    </Context.Provider>
  );
}
