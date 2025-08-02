export interface Lesson {
  id: string;
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  image: string;
  icon: string;
  color: string;
  examTypes: ExamType[];
  topics: Topic[];
  advantages: Advantage[];
  services: Service[];
  seo: SEO;
  location: Location;
  contact: Contact;
  createdAt: string;
  updatedAt: string;
}

export interface ExamType {
  id: string;
  name: string;
  code: string; // TYT, AYT, LGS
  topics: string[];
}

export interface Topic {
  id: string;
  title: string;
  content: string[];
  examType: string;
}

export interface Advantage {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  price?: string;
  duration?: string;
  features: string[];
}

export interface SEO {
  title: string;
  description: string;
  keywords: string[];
  ogImage: string;
  canonical: string;
}

export interface Location {
  id: string;
  name: string;
  slug: string;
  city: string;
  district?: string;
  address: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface Contact {
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
}

// URL yapısı için
export interface LessonURL {
  lesson: string; // fizik, matematik, kimya
  location: string; // sakarya, mamak, ankara
  district?: string; // mamak, çankaya
}

// API Response
export interface LessonResponse {
  data: Lesson;
  success: boolean;
  message: string;
}

export interface LessonsResponse {
  data: Lesson[];
  success: boolean;
  message: string;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
