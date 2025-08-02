"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Logo } from "@/components/Logo";
import Link from "next/link";

export default function Home() {
  const popularLessons = [
    {
      title: "Fizik",
      slug: "fizik",
      description:
        "TYT ve AYT sınavlarına hazırlık için profesyonel fizik özel dersi.",
      icon: "⚡",
      color: "blue",
      locations: ["sakarya", "ankara", "istanbul"],
    },
    {
      title: "Matematik",
      slug: "matematik",
      description:
        "Matematik özel dersi ile sınav başarınızı garanti altına alın.",
      icon: "📐",
      color: "purple",
      locations: ["sakarya", "ankara", "istanbul"],
    },
    {
      title: "Kimya",
      slug: "kimya",
      description: "Kimya konularını kolayca öğrenin ve sınavda başarılı olun.",
      icon: "🧪",
      color: "green",
      locations: ["sakarya", "ankara", "istanbul"],
    },
    {
      title: "Biyoloji",
      slug: "biyoloji",
      description: "Biyoloji özel dersi ile konuları detaylı şekilde öğrenin.",
      icon: "🧬",
      color: "orange",
      locations: ["sakarya", "ankara", "istanbul"],
    },
    {
      title: "Türkçe",
      slug: "turkce",
      description: "Türkçe ve dil bilgisi konularında uzmanlaşın.",
      icon: "📚",
      color: "red",
      locations: ["sakarya", "ankara", "istanbul"],
    },
    {
      title: "Tarih",
      slug: "tarih",
      description: "Tarih konularını eğlenceli şekilde öğrenin.",
      icon: "🏛️",
      color: "yellow",
      locations: ["sakarya", "ankara", "istanbul"],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Logo size="md" />
            <h1 className="text-xl font-bold text-gray-900">
              Özel Dersle Başar
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              İletişim
            </Button>
            <Button
              size="sm"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              Hemen Başla
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <Badge variant="secondary" className="mb-4 text-sm">
            🎯 Sınav Başarısı Garantisi
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            TYT, AYT ve LGS
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Özel Ders Platformu
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Deneyimli öğretmenlerimizle birlikte sınav başarınızı garanti altına
            alın. Kişiselleştirilmiş eğitim programları ve modern öğretim
            yöntemleriyle hedeflerinize ulaşın.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg px-8 py-3"
            >
              📞 Hemen Ara
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-3">
              📱 WhatsApp
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Neden Bizi Seçmelisiniz?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Profesyonel eğitim kadromuz ve kanıtlanmış başarı yöntemlerimizle
            sınav hazırlığınızı en üst seviyeye çıkarın.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">👨‍🏫</span>
              </div>
              <CardTitle>Deneyimli Öğretmenler</CardTitle>
              <CardDescription>
                Alanında uzman, yılların deneyimine sahip öğretmenlerimizle
                çalışın.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📊</span>
              </div>
              <CardTitle>Kişiselleştirilmiş Program</CardTitle>
              <CardDescription>
                Her öğrencinin ihtiyaçlarına özel hazırlanmış eğitim
                programları.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <CardTitle>Kanıtlanmış Başarı</CardTitle>
              <CardDescription>
                Yüzlerce öğrencimizin sınav başarısı ile kanıtlanmış eğitim
                yöntemleri.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Dersler Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Popüler Derslerimiz
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Tüm sınav türlerinde uzmanlaşmış öğretmenlerimizle hazırlanın.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularLessons.map((lesson, index) => (
            <Card
              key={lesson.slug}
              className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
            >
              <Link href={`/dersler/${lesson.slug}/sakarya`}>
                <CardHeader className="text-center pb-4">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br from-${lesson.color}-100 to-${lesson.color}-200 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <span className="text-3xl">{lesson.icon}</span>
                  </div>
                  <CardTitle className="text-xl">{lesson.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {lesson.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="text-center">
                  <div className="flex flex-wrap justify-center gap-2 mb-4">
                    {lesson.locations.slice(0, 2).map((location) => (
                      <Badge
                        key={location}
                        variant="outline"
                        className="text-xs"
                      >
                        {location.charAt(0).toUpperCase() + location.slice(1)}
                      </Badge>
                    ))}
                    {lesson.locations.length > 2 && (
                      <Badge variant="secondary" className="text-xs">
                        +{lesson.locations.length - 2} şehir
                      </Badge>
                    )}
                  </div>

                  <Button
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    size="sm"
                  >
                    Detayları Gör
                  </Button>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link href="/dersler">
            <Button variant="outline" size="lg" className="text-lg px-8 py-3">
              Tüm Dersleri Gör
            </Button>
          </Link>
        </div>
      </section>

      {/* Exam Types Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Sınav Türleri
          </h2>
          <p className="text-gray-600">
            Tüm sınav türlerinde uzmanlaşmış öğretmenlerimizle hazırlanın.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">TYT</span>
              </div>
              <CardTitle className="text-blue-900">
                Temel Yeterlilik Testi
              </CardTitle>
              <CardDescription className="text-blue-700">
                Üniversite sınavının ilk aşaması için kapsamlı hazırlık
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-blue-800 space-y-2">
                <li>• Matematik ve Geometri</li>
                <li>• Türkçe ve Dil Bilgisi</li>
                <li>• Fen Bilimleri</li>
                <li>• Sosyal Bilimler</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-purple-100">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">AYT</span>
              </div>
              <CardTitle className="text-purple-900">
                Alan Yeterlilik Testi
              </CardTitle>
              <CardDescription className="text-purple-700">
                Üniversite sınavının ikinci aşaması için uzmanlaşmış eğitim
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-purple-800 space-y-2">
                <li>• Matematik ve Geometri</li>
                <li>• Fizik, Kimya, Biyoloji</li>
                <li>• Türk Dili ve Edebiyatı</li>
                <li>• Tarih, Coğrafya, Felsefe</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-green-100">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">LGS</span>
              </div>
              <CardTitle className="text-green-900">
                Liselere Geçiş Sınavı
              </CardTitle>
              <CardDescription className="text-green-700">
                Lise sınavına hazırlık için özel program
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-green-800 space-y-2">
                <li>• Matematik</li>
                <li>• Türkçe</li>
                <li>• Fen Bilimleri</li>
                <li>• Sosyal Bilgiler</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-12 text-white">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Hemen İletişime Geçin</h2>
            <p className="text-xl mb-8 opacity-90">
              Sınav başarınız için profesyonel destek almak istiyorsanız, hemen
              bizimle iletişime geçin.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="text-lg px-8 py-3"
              >
                📞 0555 123 45 67
              </Button>
              <Button
                size="lg"
                variant="secondary"
                className="text-lg px-8 py-3"
              >
                📱 WhatsApp Mesajı
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Logo size="md" />
                <h3 className="text-xl font-bold">Özel Dersle Başar</h3>
              </div>
              <p className="text-gray-400">
                TYT, AYT ve LGS sınavlarına hazırlık için profesyonel özel ders
                hizmeti.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Sınav Türleri</h4>
              <ul className="space-y-2 text-gray-400">
                <li>TYT Hazırlık</li>
                <li>AYT Hazırlık</li>
                <li>LGS Hazırlık</li>
                <li>YKS Hazırlık</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Dersler</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Matematik</li>
                <li>Fizik</li>
                <li>Kimya</li>
                <li>Biyoloji</li>
                <li>Türkçe</li>
                <li>Tarih</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">İletişim</h4>
              <ul className="space-y-2 text-gray-400">
                <li>📞 0555 123 45 67</li>
                <li>📱 WhatsApp</li>
                <li>📧 info@ozelderslebasar.com</li>
                <li>📍 İstanbul, Türkiye</li>
              </ul>
            </div>
          </div>

          <Separator className="my-8 bg-gray-800" />

          <div className="text-center text-gray-400">
            <p>&copy; 2024 Özel Dersle Başar. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
