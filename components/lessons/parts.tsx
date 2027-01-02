"use client";

import { useState } from "react";

/** Small building blocks the longer topic pages share. */

export const List = ({ items }: { items: string[][] }) => (
  <dl className="terms">
    {items.map(([term, meaning]) => (
      <div key={term}>
        <dt>{term}</dt>
        <dd>{meaning}</dd>
      </div>
    ))}
  </dl>
);

export const Table = ({ head, rows }: { head: string[]; rows: string[][] }) => (
  <div className="scroll stack">
    <table>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.join()}>
            {row.map((cell, i) => (
              <td key={i} data-label={head[i]}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/** Extra depth, closed until asked for, so a section stays short. */
export const More = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <details>
    <summary>{title}</summary>
    {children}
  </details>
);

export const Picks = ({ items, value, onPick, label }: { items: string[]; value: number; onPick: (i: number) => void; label: string }) => (
  <div className="picks" role="group" aria-label={label}>
    {items.map((item, i) => (
      <button key={item} aria-pressed={value === i} onClick={() => onPick(i)}>
        {item}
      </button>
    ))}
  </div>
);

/** A labelled slider in the site's own style. */
export function Slider({ label, value, min, max, step, onChange, shown }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; shown: string }) {
  return (
    <div className="knob">
      <p>
        <span>{label}</span>
        <b>{shown}</b>
      </p>
      <div className="slider" style={{ "--at": (value - min) / (max - min) } as React.CSSProperties}>
        <div className="rail" aria-hidden="true">
          <i />
        </div>
        <input type="range" min={min} max={max} step={step} value={value} aria-label={label} aria-valuetext={shown} onChange={(e) => onChange(Number(e.target.value))} />
      </div>
    </div>
  );
}

/** Type to filter the key terms, instead of scrolling a long list. */
export function Terms({ items }: { items: string[][] }) {
  const [find, setFind] = useState("");
  const q = find.trim().toLowerCase();
  const shown = items.filter(([t, m]) => `${t} ${m}`.toLowerCase().includes(q));
  return (
    <div className="termfind">
      <input type="search" value={find} onChange={(e) => setFind(e.target.value)} placeholder={`Search ${items.length} key terms`} aria-label="Search key terms" />
      {shown.length ? (
        <List items={shown} />
      ) : (
        <p role="status">
          No term matches “{find}”.{" "}
          <button className="text inline" onClick={() => setFind("")}>
            Show all
          </button>
        </p>
      )}
    </div>
  );
}
