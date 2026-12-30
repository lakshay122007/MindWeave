import Link from "next/link";
import { openSubject, subjectGroups } from "@/lib/subjects";

export default function Subjects() {
  return (
    <div className="view">
      <section className="block">
        <div className="wrap">
          <h1>Subjects</h1>
          <p className="lead">Twenty-seven subjects in seven groups. Introduction to Psychology is open now, and the rest are being written.</p>
          <div className="groups">
            {subjectGroups.map(([group, subjects]) => (
              <div className="group" key={group}>
                <h3>{group}</h3>
                <ul>
                  {subjects.map((s) => (
                    <li key={s}>
                      {s === openSubject ? <Link href="/course">{s}</Link> : s}
                      <span>{s === openSubject ? "Open now" : "Being written"}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
