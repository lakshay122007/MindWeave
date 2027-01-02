import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Brain from "@/components/lessons/Brain";
import Memory from "@/components/lessons/Memory";
import Perception from "@/components/lessons/Perception";
import ResearchMethods from "@/components/lessons/ResearchMethods";
import WhatPsychologyIs from "@/components/lessons/WhatPsychologyIs";
import { lessonIds } from "@/lib/lessons";
import { topicById } from "@/lib/topics";

type Props = { params: Promise<{ id: string }> };

const pages: Record<string, React.ComponentType> = { psychology: WhatPsychologyIs, methods: ResearchMethods, brain: Brain, perception: Perception, memory: Memory };

export const generateStaticParams = () => lessonIds.map((id) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const topic = topicById((await params).id);
  return { title: topic ? `${topic.title} | MindWeave` : "MindWeave" };
}

export default async function TopicPage({ params }: Props) {
  const Lesson = pages[(await params).id];
  if (!Lesson) notFound();
  return (
    <div className="view">
      <Lesson />
    </div>
  );
}
