"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

export type Mode = "student" | "teacher" | "researcher";
export type Progress = { done: string[]; saved: string[]; recent: string[]; span: number; stroop: number | null };

const empty: Progress = { done: [], saved: [], recent: [], span: 0, stroop: null };
const KEY = "mindweave";

type Store = {
  progress: Progress;
  update: (change: (p: Progress) => Partial<Progress>) => void;
  mode: Mode;
  setMode: (m: Mode) => void;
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
  const [mode, setMode] = useState<Mode>("student");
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

  useEffect(() => {
    document.body.dataset.mode = mode;
  }, [mode]);

  const update = useCallback((change: (p: Progress) => Partial<Progress>) => {
    setProgress((p) => ({ ...p, ...change(p) }));
  }, []);

  const toast = useCallback((message: string, undo?: () => void) => {
    clearTimeout(timer.current);
    setNote({ message, undo });
    timer.current = setTimeout(() => setNote(null), 5000);
  }, []);

  return (
    <Context.Provider value={{ progress, update, mode, setMode, toast }}>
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
