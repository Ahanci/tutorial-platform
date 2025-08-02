import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Hero() {
  return (
    <section className="py-24 text-center">
      <div className="space-y-6">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
          TYT ve AYT Fizik
          <br />
          Özel Ders
        </h1>
        <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
          Profesyonel fizik öğretmeni ile birebir özel ders. TYT ve AYT
          sınavlarına hazırlık, konu anlatımı ve soru çözümü.
        </p>
        <div className="flex justify-center gap-4">
          <Button asChild size="lg">
            <Link href="#iletisim">Hemen Başla</Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="#hizmetler">Hizmetleri İncele</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
