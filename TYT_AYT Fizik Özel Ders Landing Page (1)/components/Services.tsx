import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { AtomIcon, FormulaIcon, WaveIcon, LightningIcon, GearIcon, GraphIcon } from "./PhysicsIcons";
import { Badge } from "./ui/badge";

export function Services() {
  const services = [
    {
      icon: <AtomIcon className="w-8 h-8 text-primary" />,
      title: "Atom ve Nükleer Fizik",
      description: "Atom yapısı, radioaktivite, nükleer reaksiyonlar ve modern fizik konularında uzman eğitim",
      topics: ["Atom Modelleri", "Radyoaktivite", "Nükleer Enerji"],
      color: "primary"
    },
    {
      icon: <LightningIcon className="w-8 h-8 text-blue-500" />,
      title: "Elektrik ve Manyetizma",
      description: "Elektrik akımı, manyetik alan, elektromanyetik indüksiyon konularında derinlemesine öğretim",
      topics: ["Ohm Kanunu", "Manyetik Alan", "İndüksiyon"],
      color: "blue-500"
    },
    {
      icon: <WaveIcon className="w-8 h-8 text-green-500" />,
      title: "Dalgalar ve Optik",
      description: "Ses dalgaları, ışık, dalga özelikleri ve optik sistemler konularında pratik çözümler",
      topics: ["Ses Dalgaları", "Işık", "Mercekler"],
      color: "green-500"
    },
    {
      icon: <GearIcon className="w-8 h-8 text-purple-500" />,
      title: "Mekanik",
      description: "Kinematik, dinamik, enerji, momentum konularında problem çözme teknikleri",
      topics: ["Hareket", "Kuvvet", "Enerji"],
      color: "purple-500"
    },
    {
      icon: <FormulaIcon className="w-8 h-8 text-orange-500" />,
      title: "Formül ve Problem Çözme",
      description: "Tüm fizik formüllerinin sistematik öğrenimi ve hızlı problem çözme yöntemleri",
      topics: ["Formül Bankası", "Çözüm Teknikleri", "Hız Testi"],
      color: "orange-500"
    },
    {
      icon: <GraphIcon className="w-8 h-8 text-red-500" />,
      title: "Grafik Analizi",
      description: "Fizik problemlerindeki grafikleri okuma, yorumlama ve analiz etme becerileri",
      topics: ["Hız-Zaman", "Konum-Zaman", "Kuvvet Grafikeri"],
      color: "red-500"
    }
  ];

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Hizmetlerimiz
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            TYT/AYT Fizik'te Tam Destek
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Müfredatın tüm konularını kapsayan özel ders programlarımızla fizik sınavlarında 
            başarıya ulaşmanız için gereken her şeyi sunuyoruz.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/20">
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-3 mb-3">
                  <div className={`p-3 bg-${service.color}/10 rounded-lg group-hover:scale-110 transition-transform`}>
                    {service.icon}
                  </div>
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription className="text-base">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {service.topics.map((topic, topicIndex) => (
                    <Badge 
                      key={topicIndex} 
                      variant="outline" 
                      className="text-xs"
                    >
                      {topic}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}