import { Metadata } from "next";
import { notFound } from "next/navigation";
import { apiService } from "@/services/api";
import { Lesson } from "@/types/lesson";
import { LessonHero } from "@/components/lessons/LessonHero";
import { LessonTopics } from "@/components/lessons/LessonTopics";
import { LessonServices } from "@/components/lessons/LessonServices";
import { LessonAdvantages } from "@/components/lessons/LessonAdvantages";
import { LessonContact } from "@/components/lessons/LessonContact";
import { LessonHeader } from "@/components/lessons/LessonHeader";
import { LessonFooter } from "@/components/lessons/LessonFooter";

interface LessonPageProps {
  params: {
    lesson: string;
    location: string;
  };
}

// SEO için metadata generate et
export async function generateMetadata({
  params,
}: LessonPageProps): Promise<Metadata> {
  try {
    const lesson = await apiService.getLesson(params.lesson, params.location);

    return {
      title: lesson.seo.title,
      description: lesson.seo.description,
      keywords: lesson.seo.keywords.join(", "),
      openGraph: {
        title: lesson.seo.title,
        description: lesson.seo.description,
        images: [lesson.seo.ogImage],
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: lesson.seo.title,
        description: lesson.seo.description,
        images: [lesson.seo.ogImage],
      },
      alternates: {
        canonical: lesson.seo.canonical,
      },
    };
  } catch (error) {
    return {
      title: "Ders Bulunamadı",
      description: "Aradığınız ders sayfası bulunamadı.",
    };
  }
}

// Statik sayfa oluşturma için generateStaticParams
export async function generateStaticParams() {
  try {
    const lessons = await apiService.getLessons({ limit: 100 });

    return lessons.data.map((lesson) => ({
      lesson: lesson.slug,
      location: lesson.location.slug,
    }));
  } catch (error) {
    console.error("Static params generation failed:", error);
    return [];
  }
}

export default async function LessonPage({ params }: LessonPageProps) {
  let lesson: Lesson;

  try {
    lesson = await apiService.getLesson(params.lesson, params.location);
  } catch (error) {
    console.error("Lesson not found:", error);
    notFound();
  }

  return (
    <>
      <LessonHeader lesson={lesson} />
      <main className="container mx-auto px-4">
        <LessonHero lesson={lesson} />
        <LessonTopics topics={lesson.topics} examTypes={lesson.examTypes} />
        <LessonServices services={lesson.services} />
        <LessonAdvantages advantages={lesson.advantages} />
        <LessonContact contact={lesson.contact} location={lesson.location} />
      </main>
      <LessonFooter lesson={lesson} />
    </>
  );
}
