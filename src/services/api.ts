import { Lesson, LessonResponse, LessonsResponse } from "@/types/lesson";
import { samplePhysicsLesson } from "@/data/sample-lesson";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://api.ozelderslebasar.com";

class ApiService {
  private async request<T>(
    endpoint: string,
    options?: RequestInit
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;

    const config: RequestInit = {
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error("API Request failed:", error);
      throw error;
    }
  }

  // Ders sayfası verilerini getir (Statik veri ile)
  async getLesson(lessonSlug: string, locationSlug: string): Promise<Lesson> {
    // Şimdilik statik veri döndürüyoruz
    // Gerçek API hazır olduğunda bu kısım değişecek
    if (lessonSlug === "fizik" && locationSlug === "sakarya") {
      return samplePhysicsLesson;
    }

    // Diğer dersler için örnek veri oluştur
    const lesson: Lesson = {
      ...samplePhysicsLesson,
      id: `${lessonSlug}-${locationSlug}`,
      title: lessonSlug.charAt(0).toUpperCase() + lessonSlug.slice(1),
      slug: lessonSlug,
      seo: {
        title: `${
          lessonSlug.charAt(0).toUpperCase() + lessonSlug.slice(1)
        } Özel Ders ${
          locationSlug.charAt(0).toUpperCase() + locationSlug.slice(1)
        } - TYT AYT ${
          lessonSlug.charAt(0).toUpperCase() + lessonSlug.slice(1)
        } Özel Ders`,
        description: `${
          locationSlug.charAt(0).toUpperCase() + locationSlug.slice(1)
        }'da TYT ve AYT sınavlarına hazırlık için ${lessonSlug} özel ders. Deneyimli ${lessonSlug} öğretmeni ile birebir özel ders, konu anlatımı ve soru çözümü.`,
        keywords: [
          `${lessonSlug} özel ders`,
          `${locationSlug} ${lessonSlug} özel ders`,
          `TYT ${lessonSlug}`,
          `AYT ${lessonSlug}`,
          `${lessonSlug} öğretmeni`,
          `${locationSlug} özel ders`,
        ],
        ogImage: `/images/${lessonSlug}-og.jpg`,
        canonical: `https://ozelderslebasar.com/dersler/${lessonSlug}/${locationSlug}`,
      },
      location: {
        ...samplePhysicsLesson.location,
        id: locationSlug,
        name: locationSlug.charAt(0).toUpperCase() + locationSlug.slice(1),
        slug: locationSlug,
        city: locationSlug.charAt(0).toUpperCase() + locationSlug.slice(1),
        address: `${
          locationSlug.charAt(0).toUpperCase() + locationSlug.slice(1)
        } Merkez`,
      },
    };

    return lesson;
  }

  // Tüm dersleri getir
  async getLessons(params?: {
    page?: number;
    limit?: number;
    location?: string;
    examType?: string;
  }): Promise<LessonsResponse> {
    // Şimdilik örnek veri döndürüyoruz
    const lessons: Lesson[] = [
      samplePhysicsLesson,
      {
        ...samplePhysicsLesson,
        id: "2",
        title: "Matematik",
        slug: "matematik",
        icon: "📐",
        seo: {
          title: "Matematik Özel Ders Sakarya - TYT AYT Matematik Özel Ders",
          description:
            "Sakarya'da TYT ve AYT sınavlarına hazırlık için matematik özel ders.",
          keywords: [
            "matematik özel ders",
            "sakarya matematik özel ders",
            "TYT matematik",
            "AYT matematik",
          ],
          ogImage: "/images/mathematics-og.jpg",
          canonical: "https://ozelderslebasar.com/dersler/matematik/sakarya",
        },
      },
      {
        ...samplePhysicsLesson,
        id: "3",
        title: "Kimya",
        slug: "kimya",
        icon: "🧪",
        seo: {
          title: "Kimya Özel Ders Sakarya - TYT AYT Kimya Özel Ders",
          description:
            "Sakarya'da TYT ve AYT sınavlarına hazırlık için kimya özel ders.",
          keywords: [
            "kimya özel ders",
            "sakarya kimya özel ders",
            "TYT kimya",
            "AYT kimya",
          ],
          ogImage: "/images/chemistry-og.jpg",
          canonical: "https://ozelderslebasar.com/dersler/kimya/sakarya",
        },
      },
    ];

    return {
      data: lessons,
      success: true,
      message: "Lessons retrieved successfully",
      pagination: {
        page: params?.page || 1,
        limit: params?.limit || 10,
        total: lessons.length,
        totalPages: 1,
      },
    };
  }

  // Lokasyon bazlı dersleri getir
  async getLessonsByLocation(locationSlug: string): Promise<Lesson[]> {
    const lessons = await this.getLessons();
    return lessons.data.filter(
      (lesson) => lesson.location.slug === locationSlug
    );
  }

  // Ders türüne göre getir
  async getLessonsByType(lessonSlug: string): Promise<Lesson[]> {
    const lessons = await this.getLessons();
    return lessons.data.filter((lesson) => lesson.slug === lessonSlug);
  }

  // Popüler dersleri getir
  async getPopularLessons(limit: number = 6): Promise<Lesson[]> {
    const lessons = await this.getLessons();
    return lessons.data.slice(0, limit);
  }

  // Arama yap
  async searchLessons(query: string): Promise<Lesson[]> {
    const lessons = await this.getLessons();
    return lessons.data.filter(
      (lesson) =>
        lesson.title.toLowerCase().includes(query.toLowerCase()) ||
        lesson.description.toLowerCase().includes(query.toLowerCase())
    );
  }
}

export const apiService = new ApiService();
