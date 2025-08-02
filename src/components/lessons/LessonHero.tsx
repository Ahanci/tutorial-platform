"use client";

import { Button } from "@/components/ui/button";
import { Lesson } from "@/types/lesson";
import Link from "next/link";
import { useEffect, useState } from "react";

interface LessonHeroProps {
  lesson: Lesson;
}

export function LessonHero({ lesson }: LessonHeroProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleContact = () => {
    if (!isClient) return;

    // WhatsApp linki oluştur
    const message = encodeURIComponent(
      `Merhaba! ${lesson.title} özel dersi hakkında bilgi almak istiyorum.`
    );
    window.open(
      `https://wa.me/${lesson.contact.whatsapp}?text=${message}`,
      "_blank"
    );
  };

  const handleCall = () => {
    if (!isClient) return;
    window.open(`tel:${lesson.contact.phone}`, "_self");
  };

  return (
    <section className="py-24 text-center">
      <div className="space-y-6">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
          TYT ve AYT {lesson.title}
          <br />
          Özel Ders
        </h1>
        <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
          Profesyonel {lesson.title.toLowerCase()} öğretmeni ile birebir özel
          ders. TYT ve AYT sınavlarına hazırlık, konu anlatımı ve soru çözümü.
        </p>
        <div className="flex justify-center gap-4">
          <Button onClick={handleCall} size="lg">
            Hemen Başla
          </Button>
          <Button variant="outline" size="lg" onClick={handleContact}>
            WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
