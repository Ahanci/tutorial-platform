"use client";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { Lesson } from "@/types/lesson";
import Link from "next/link";

interface LessonHeaderProps {
  lesson: Lesson;
}

export function LessonHeader({ lesson }: LessonHeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo size="sm" />
            <span className="hidden font-bold sm:inline-block">
              Özel Dersle Başar
            </span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link
              href="#konular"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Konular
            </Link>
            <Link
              href="#hizmetler"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Hizmetler
            </Link>
            <Link
              href="#iletisim"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              İletişim
            </Link>
          </nav>
          <div className="flex items-center space-x-2">
            <Button asChild variant="outline" size="sm">
              <Link href="#iletisim">İletişim</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="#iletisim">Hemen Başla</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
