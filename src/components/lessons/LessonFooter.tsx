import { Separator } from "@/components/ui/separator";
import { Logo } from "@/components/Logo";
import { Lesson } from "@/types/lesson";

interface LessonFooterProps {
  lesson: Lesson;
}

export function LessonFooter({ lesson }: LessonFooterProps) {
  return (
    <footer className="border-t">
      <div className="container py-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Logo size="sm" />
              <h3 className="text-lg font-semibold">
                {lesson.title} Özel Ders
              </h3>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Profesyonel {lesson.title.toLowerCase()} öğretmeni ile birebir
              özel ders.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Hızlı Bağlantılar</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#konular"
                  className="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50"
                >
                  Konular
                </a>
              </li>
              <li>
                <a
                  href="#hizmetler"
                  className="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50"
                >
                  Hizmetler
                </a>
              </li>
              <li>
                <a
                  href="#iletisim"
                  className="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50"
                >
                  İletişim
                </a>
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">İletişim</h3>
            <ul className="space-y-2">
              <li className="text-sm text-gray-500 dark:text-gray-400">
                Email: {lesson.contact.email}
              </li>
              <li className="text-sm text-gray-500 dark:text-gray-400">
                Tel: {lesson.contact.phone}
              </li>
              <li className="text-sm text-gray-500 dark:text-gray-400">
                WhatsApp: {lesson.contact.whatsapp}
              </li>
            </ul>
          </div>
        </div>
        <Separator className="my-8" />
        <div className="text-center text-sm text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} {lesson.title} Özel Ders. Tüm hakları
          saklıdır.
        </div>
      </div>
    </footer>
  );
}
