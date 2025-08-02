import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container py-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">TYT AYT Fizik Özel Ders</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Profesyonel fizik öğretmeni ile birebir özel ders.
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
                Email: info@fizikozelders.com
              </li>
              <li className="text-sm text-gray-500 dark:text-gray-400">
                Tel: 0555 555 55 55
              </li>
            </ul>
          </div>
        </div>
        <Separator className="my-8" />
        <div className="text-center text-sm text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} TYT AYT Fizik Özel Ders. Tüm hakları
          saklıdır.
        </div>
      </div>
    </footer>
  );
}
