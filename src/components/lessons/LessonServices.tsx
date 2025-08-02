"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Service } from "@/types/lesson";

interface LessonServicesProps {
  services: Service[];
}

export function LessonServices({ services }: LessonServicesProps) {
  return (
    <section id="hizmetler" className="py-16">
      <div className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tighter text-center">
          Hizmetlerimiz
        </h2>
        <p className="text-center text-gray-500 dark:text-gray-400 max-w-[700px] mx-auto">
          Size özel hazırlanmış özel ders hizmetlerimiz
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="mb-4 w-fit rounded-lg bg-primary/10 p-2">
                  <span className="text-2xl">{service.icon}</span>
                </div>
                <CardTitle>{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent></CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
