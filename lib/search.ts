import { topics, type Topic } from "./topics";

const skip = new Set(["the", "and", "what", "why", "how", "is", "of", "do", "we", "to", "in", "my"]);
const norm = (s: string) => s.toLowerCase().trim();

export type Hit = { topic: Topic; score: number; why: string };

export function searchTopics(query: string): Hit[] {
  const words = norm(query).split(/\s+/).filter((w) => w.length > 1 && !skip.has(w));
  return topics
    .map((topic) => {
      let score = 0;
      let why = "";
      for (const w of words) {
        if (norm(topic.title).includes(w)) score += 6;
        if (topic.keywords.includes(w)) score += 4;
        const idea = topic.ideas.find(([term]) => norm(term).includes(w));
        if (idea) {
          score += 3;
          why ||= `${idea[0]}: ${idea[1]}`;
        }
        const body = [topic.question, topic.summary, ...topic.ideas.map((i) => i[1])].join(" ");
        if (norm(body).includes(w)) score += 1;
      }
      return { topic, score, why: why || topic.question };
    })
    .filter((hit) => hit.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);
}

/** Closest known word within two letter edits, for "Did you mean". */
export function suggestWord(query: string): string | null {
  const distance = (a: string, b: string) => {
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const row = [i];
      for (let j = 1; j <= b.length; j++)
        row[j] = Math.min(row[j - 1] + 1, prev[j] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = row;
    }
    return prev[b.length];
  };
  const words = new Set(topics.flatMap((t) => norm(`${t.keywords} ${t.title}`).split(" ")));
  let best: string | null = null;
  let bestScore = 3;
  for (const word of words) {
    const d = distance(norm(query), word);
    if (d < bestScore) [best, bestScore] = [word, d];
  }
  return best;
}
