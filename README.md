# Tutorial Platform

My Online lesson platform - TYT, AYT ve LGS sınavlarına hazırlık için profesyonel özel ders platformu.

## Özellikler

- **Ana Sayfa**: Modern ve responsive tasarım ile ders kategorileri
- **Ders Sayfaları**: Her ders için özel landing page'ler
- **İletişim Formu**: Öğrenci-öğretmen iletişimi için form
- **Responsive Tasarım**: Mobil ve desktop uyumlu
- **SEO Optimizasyonu**: Her sayfa için özel meta etiketleri

## Teknolojiler

- [Next.js 15](https://nextjs.org) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Radix UI](https://www.radix-ui.com/) - UI components
- [React Hook Form](https://react-hook-form.com/) - Form handling
- [Zod](https://zod.dev/) - Schema validation

## Başlangıç

Development server'ı başlatmak için:

```bash
npm run dev
# veya
yarn dev
# veya
pnpm dev
# veya
bun dev
```

[http://localhost:3000](http://localhost:3000) adresini tarayıcınızda açarak sonucu görebilirsiniz.

## Proje Yapısı

```
src/
├── app/                    # Next.js App Router
│   ├── dersler/           # Ders sayfaları
│   ├── globals.css        # Global stiller
│   ├── layout.tsx         # Ana layout
│   └── page.tsx           # Ana sayfa
├── components/            # React componentleri
│   ├── lessons/          # Ders sayfası componentleri
│   └── ui/               # UI componentleri
├── data/                 # Örnek veriler
├── lib/                  # Utility fonksiyonları
├── services/             # API servisleri
└── types/                # TypeScript tipleri
```

## Ders Sayfaları

Her ders için dinamik sayfalar oluşturulur:

- `/dersler/[lesson]/[location]` - Örnek: `/dersler/fizik/sakarya`

## Daha Fazla Bilgi

Next.js hakkında daha fazla bilgi için:

- [Next.js Dokümantasyonu](https://nextjs.org/docs) - Next.js özellikleri ve API'si
- [Next.js Öğrenin](https://nextjs.org/learn) - İnteraktif Next.js tutorial'ı

## Deploy

Next.js uygulamanızı deploy etmenin en kolay yolu [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) kullanmaktır.

Daha fazla detay için [Next.js deployment dokümantasyonu](https://nextjs.org/docs/app/building-your-application/deploying)'na bakın.
