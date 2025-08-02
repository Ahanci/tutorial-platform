import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { CheckCircle, Clock, Users, Target, BookOpen, Award } from "lucide-react";

export function Advantages() {
  const advantages = [
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Birebir Özel Ders",
      description: "Tamamen size özel hazırlanmış ders programı ve bireysel ilgi",
      features: ["Kişiselleştirilmiş Plan", "Esnek Zaman", "Tam Odak"]
    },
    {
      icon: <Target className="w-8 h-8 text-blue-500" />,
      title: "Hedef Odaklı Eğitim",
      description: "TYT/AYT sınavlarına özel stratejiler ve teknikler",
      features: ["Sınav Taktikleri", "Zaman Yönetimi", "Puan Optimizasyonu"]
    },
    {
      icon: <Clock className="w-8 h-8 text-green-500" />,
      title: "Esnek Zaman Dilimi",
      description: "Kendi programınıza uygun ders saatleri",
      features: ["7/24 Erişim", "Esnek Saatler", "Online Platform"]
    },
    {
      icon: <BookOpen className="w-8 h-8 text-purple-500" />,
      title: "Kapsamlı Kaynak",
      description: "Tüm konuları kapsayan özel hazırlanmış materyaller",
      features: ["Video Kütüphanesi", "Soru Bankası", "Özet Notlar"]
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-orange-500" />,
      title: "Sürekli Takip",
      description: "Performansınızı sürekli izleme ve gelişim raporları",
      features: ["Haftalık Raporlar", "Gelişim Analizi", "Hedef Belirleme"]
    },
    {
      icon: <Award className="w-8 h-8 text-red-500" />,
      title: "Uzman Eğitmen",
      description: "Alanında deneyimli ve başarı kanıtlanmış öğretmenler",
      features: ["10+ Yıl Tecrübe", "YKS Uzmanı", "Yüksek Başarı Oranı"]
    }
  ];

  const stats = [
    { value: "98%", label: "Öğrenci Memnuniyeti", desc: "Derslerden memnun olan öğrenci oranı" },
    { value: "450+", label: "Ortalama Puan Artışı", desc: "TYT/AYT fizik netinde artış" },
    { value: "89%", label: "Hedef Üniversite", desc: "İstedikleri üniversiteye yerleşen öğrenci oranı" },
    { value: "24/7", label: "Destek", desc: "Sürekli erişilebilir öğrenme platformu" }
  ];

  return (
    <section id="advantages" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Avantajlarımız
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Neden Bizi Tercih Etmelisiniz?
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Fizik derslerinde başarınızı garanti altına alan özel avantajlarımızı keşfedin. 
            Uzman kadromuz ve kanıtlanmış yöntemlerimizle hedefinize ulaşın.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center border-border/50">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="font-medium mb-1">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.desc}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Advantages Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((advantage, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border/50">
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:scale-110 transition-transform">
                    {advantage.icon}
                  </div>
                </div>
                <CardTitle className="text-xl">{advantage.title}</CardTitle>
                <p className="text-muted-foreground">{advantage.description}</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {advantage.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}