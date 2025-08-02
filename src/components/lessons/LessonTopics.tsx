"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Topic, ExamType } from "@/types/lesson";

interface LessonTopicsProps {
  topics: Topic[];
  examTypes: ExamType[];
}

export function LessonTopics({ topics, examTypes }: LessonTopicsProps) {
  return (
    <section id="konular" className="py-16">
      <div className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tighter text-center">
          {topics[0]?.subject || "Ders"} Konuları
        </h2>
        <p className="text-center text-gray-500 dark:text-gray-400 max-w-[700px] mx-auto">
          TYT ve AYT sınavlarında çıkan tüm{" "}
          {topics[0]?.subject?.toLowerCase() || "ders"} konularını detaylı
          şekilde öğrenin.
        </p>
        <Accordion
          type="single"
          collapsible
          className="w-full max-w-2xl mx-auto"
        >
          {topics.map((topic, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-lg font-semibold">
                {topic.name}
              </AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc list-inside space-y-2">
                  {topic.chapters.map((chapter, chapterIndex) => (
                    <li
                      key={chapterIndex}
                      className="text-gray-600 dark:text-gray-300"
                    >
                      {chapter.name}
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
