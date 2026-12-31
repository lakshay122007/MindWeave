import { Suspense } from "react";
import ThreadStory from "@/components/ThreadStory";
import Stroop from "@/components/Stroop";
import TopicList from "@/components/TopicList";

export default function Course() {
  return (
    <div className="view">
      <ThreadStory />
      <Suspense>
        <TopicList />
      </Suspense>
      <Stroop />
    </div>
  );
}
