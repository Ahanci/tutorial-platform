import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BookOpen, Brain, Target, Users } from "lucide-react";

const services = [
  {
    title: "Birebir Özel Ders",
    description: "Kişiye özel ders programı ve öğrenme hızına uygun anlatım",
    icon: Users,
  },
  {
    title: "Konu Anlatımı",
    description: "Detaylı ve anlaşılır fizik konu anlatımları",
    icon: BookOpen,
  },
  {
    title: "Soru Çözümü",
    description: "TYT ve AYT seviyesinde soru çözüm teknikleri",
    icon: Brain,
  },
  {
    title: "Sınav Hazırlık",
    description: "Sınav stratejileri ve zaman yönetimi teknikleri",
    icon: Target,
  },
];

export function Services() {
  return (
    <section id="hizmetler" className="py-16">
      <div className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tighter text-center">
          Hizmetlerimiz
        </h2>
        <p className="text-center text-gray-500 dark:text-gray-400 max-w-[700px] mx-auto">
          Size özel hazırlanmış fizik özel ders hizmetlerimiz
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index}>
                <CardHeader>
                  <div className="mb-4 w-fit rounded-lg bg-primary/10 p-2">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent></CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
