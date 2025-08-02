import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Clock, GraduationCap, LineChart, Star } from "lucide-react";

const advantages = [
  {
    title: "Deneyimli Öğretmen",
    description:
      "Yıllarca edinilmiş tecrübe ve profesyonel öğretmenlik yaklaşımı",
    icon: GraduationCap,
  },
  {
    title: "Esnek Programlama",
    description: "Size uygun gün ve saatlerde ders programı",
    icon: Clock,
  },
  {
    title: "Sürekli Gelişim",
    description: "Düzenli takip ve gelişim raporlaması",
    icon: LineChart,
  },
  {
    title: "Kaliteli Eğitim",
    description: "Modern öğretim teknikleri ve güncel müfredat",
    icon: Star,
  },
];

export function Advantages() {
  return (
    <section className="py-16 bg-muted/50">
      <div className="container space-y-6">
        <h2 className="text-3xl font-bold tracking-tighter text-center">
          Neden Biz?
        </h2>
        <p className="text-center text-gray-500 dark:text-gray-400 max-w-[700px] mx-auto">
          Fizik özel derslerimizin size sunduğu avantajlar
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((advantage, index) => {
            const Icon = advantage.icon;
            return (
              <Card key={index} className="bg-background">
                <CardHeader>
                  <div className="mb-4 w-fit rounded-lg bg-primary/10 p-2">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{advantage.title}</CardTitle>
                  <CardDescription>{advantage.description}</CardDescription>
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
