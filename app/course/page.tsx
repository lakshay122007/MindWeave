import { Suspense } from "react";
import CourseStory from "@/components/CourseStory";
import Stroop from "@/components/Stroop";
import TopicList from "@/components/TopicList";

export default function Course() {
  return (
    <div className="view">
      <CourseStory />
      <Suspense>
        <TopicList />
      </Suspense>
      <Stroop />
    </div>
  );
}
