import { describe, expect, it } from "vitest";
import { searchTopics, suggestWord } from "../lib/search";

describe("search", () => {
  it("finds a topic from an everyday word", () => {
    expect(searchTopics("forgetting")[0].topic.id).toBe("memory");
    expect(searchTopics("why do we sleep")[0].topic.id).toBe("consciousness");
  });
  it("returns nothing for unknown words and suggests a close one", () => {
    expect(searchTopics("memroy")).toHaveLength(0);
    expect(suggestWord("memroy")).toBe("memory");
  });
});
