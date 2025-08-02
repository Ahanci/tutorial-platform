import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const topics = [
  {
    title: "TYT Fizik Konuları",
    content: [
      "Fizik Bilimine Giriş",
      "Madde ve Özellikleri",
      "Hareket ve Kuvvet",
      "Enerji",
      "Isı, Sıcaklık ve Genleşme",
      "Elektrostatik",
      "Elektrik ve Manyetizma",
      "Dalgalar ve Ses",
      "Optik",
    ],
  },
  {
    title: "AYT Fizik Konuları",
    content: [
      "Vektörler",
      "Kuvvet ve Hareket",
      "Enerji ve Hareket",
      "Çembersel Hareket",
      "Basit Harmonik Hareket",
      "Dalga Mekaniği",
      "Elektrik ve Manyetizma",
      "Modern Fizik",
      "Modern Fiziğin Teknolojideki Uygulamaları",
    ],
  },
];

export function PhysicsTopics() {
  return (
    <section id="konular" className="py-16">
      <div className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tighter text-center">
          Fizik Konuları
        </h2>
        <p className="text-center text-gray-500 dark:text-gray-400 max-w-[700px] mx-auto">
          TYT ve AYT sınavlarında çıkan tüm fizik konularını detaylı şekilde
          öğrenin.
        </p>
        <Accordion
          type="single"
          collapsible
          className="w-full max-w-2xl mx-auto"
        >
          {topics.map((topic, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-lg font-semibold">
                {topic.title}
              </AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc list-inside space-y-2">
                  {topic.content.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="text-gray-600 dark:text-gray-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
