import Link from "next/link";
import DigitSpan from "@/components/DigitSpan";
import Hero from "@/components/Hero";
import Lesson from "@/components/Lesson";
import WordBand from "@/components/WordBand";
import { topicById } from "@/lib/topics";

const questions = ["memory", "perception", "social", "consciousness", "stress", "thinking"];
const roles = [
  ["Students", "Search, read, experiment and check what you remember."],
  ["Teachers", "Planned: slide drafts from reviewed topics, quizzes and class results."],
  ["Researchers", "Planned: studies with informed consent, anonymous data and analysis."],
];

export default function Home() {
  return (
    <div className="view">
      <Hero />
      <WordBand />
      <section className="block">
        <div className="wrap">
          <h2>Start with something you have wondered about</h2>
          <p className="lead">Each question opens the topic that helps answer it.</p>
          <div className="qs">
            {questions.map((id) => {
              const topic = topicById(id)!;
              return (
                <Link key={id} className="q" href={`/course?topic=${id}`}>
                  <b>{topic.question}</b>
                  <span>{topic.title}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <section className="block flush">
        <div className="wrap">
          <h2>Learn one idea in two minutes</h2>
          <p className="lead">This is how a topic unfolds: a question, a plain answer, a picture, then a check.</p>
          <Lesson />
        </div>
      </section>
      <section className="block tint">
        <div className="wrap duo">
          <div>
            <h2>Test your own memory</h2>
            <p className="lead">Digits appear one at a time. Type them back in order. Each correct round adds one digit. Many adults manage about seven.</p>
          </div>
          <DigitSpan />
        </div>
      </section>
      <section className="deep block">
        <div className="wrap">
          <h2>One place, three ways to use it</h2>
          <div className="roles">
            {roles.map(([name, text]) => (
              <div className="role" key={name}>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
