"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/components/store";
import { topicById, topics } from "@/lib/topics";

const ring = 2 * Math.PI * 125;
const planned = {
  teacher: {
    title: "Class desk",
    lead: "Teacher mode is planned and not working yet.",
    rows: [["Slide drafts", "Made from reviewed topics, for you to edit."], ["Quizzes and live class", "Students join with a code."], ["Class results", "Which ideas the class finds hard."]],
  },
  researcher: {
    title: "Research desk",
    lead: "Researcher mode is planned and not working yet.",
    rows: [["Consent", "Participants agree before any data is kept."], ["Study builder", "Questions and short tasks."], ["Analysis", "Reliability, factor analysis and export."]],
  },
};

function TopicLinks({ ids, empty }: { ids: string[]; empty: string }) {
  return (
    <ul>
      {ids.map((id) => (
        <li key={id}>
          <Link href={`/course?topic=${id}`}>{topicById(id)?.title}</Link>
        </li>
      ))}
      {!ids.length && <li>{empty}</li>}
    </ul>
  );
}

export default function Desk() {
  const { progress, mode } = useStore();
  const router = useRouter();
  const next = topics.find((t) => !progress.done.includes(t.id));
  const nextTopic = next ?? topics[0];
  const heading = !next ? "You have studied all 13" : `${progress.done.length ? "Next" : "Start here"}: ${next.title}`;
  const info = mode === "student" ? null : planned[mode];

  return (
    <div className="view">
      <section className="block">
        <div className="wrap">
          <h1>{info?.title ?? "My desk"}</h1>
          <p className="lead">{info?.lead ?? "Your progress is kept in this browser only."}</p>
          {info ? (
            <div className="groups">
              {info.rows.map(([name, text]) => (
                <div className="group" key={name}>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="desk">
              <div className="dial">
                <svg viewBox="0 0 300 300" aria-label="Topics studied">
                  {topics.map((t, i) => (
                    <circle
                      key={t.id}
                      className={`seg${progress.done.includes(t.id) ? " done" : ""}`}
                      tabIndex={0}
                      role="link"
                      cx="150"
                      cy="150"
                      r="125"
                      strokeDasharray={`${ring / 13 - 4} ${ring}`}
                      strokeDashoffset={(-i * ring) / 13}
                      onClick={() => router.push(`/course?topic=${t.id}`)}
                      onKeyDown={(e) => e.key === "Enter" && router.push(`/course?topic=${t.id}`)}
                    >
                      <title>{t.title}</title>
                    </circle>
                  ))}
                </svg>
                <div>
                  <span>
                    <b>{progress.done.length}</b>
                    <br />
                    of 13 topics studied
                  </span>
                </div>
              </div>
              <div>
                <div className="panel">
                  <h3>{heading}</h3>
                  <p>{nextTopic.question}</p>
                  <Link className="btn" href={`/course?topic=${nextTopic.id}`}>
                    Open this topic
                  </Link>
                </div>
                <div className="panel">
                  <h3>Saved for later</h3>
                  <TopicLinks ids={progress.saved} empty="Nothing yet. Use “Save for later” beside any topic." />
                </div>
                <div className="panel">
                  <h3>Recently opened</h3>
                  <TopicLinks ids={progress.recent} empty="Topics you open will appear here." />
                </div>
                <div className="panel">
                  <h3>Your experiments</h3>
                  <div className="scores">
                    <div>
                      <b>{progress.span}</b>digits, your best memory span
                    </div>
                    <div>
                      <b>{progress.stroop === null ? "Not tried" : `${progress.stroop} ms`}</b>Stroop slowdown, last try
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
