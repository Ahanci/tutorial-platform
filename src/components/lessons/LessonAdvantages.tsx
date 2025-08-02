"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Advantage } from "@/types/lesson";

interface LessonAdvantagesProps {
  advantages: Advantage[];
}

export function LessonAdvantages({ advantages }: LessonAdvantagesProps) {
  return (
    <section className="py-16 bg-muted/50">
      <div className="container space-y-6">
        <h2 className="text-3xl font-bold tracking-tighter text-center">
          Neden Biz?
        </h2>
        <p className="text-center text-gray-500 dark:text-gray-400 max-w-[700px] mx-auto">
          Özel derslerimizin size sunduğu avantajlar
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((advantage, index) => (
            <Card key={index} className="bg-background">
              <CardHeader>
                <div className="mb-4 w-fit rounded-lg bg-primary/10 p-2">
                  <span className="text-2xl">{advantage.icon}</span>
                </div>
                <CardTitle>{advantage.title}</CardTitle>
                <CardDescription>{advantage.description}</CardDescription>
              </CardHeader>
              <CardContent></CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
