import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Özel Dersle Başar - TYT/AYT/LGS Özel Ders",
  description:
    "TYT, AYT ve LGS sınavlarına hazırlık için profesyonel özel ders hizmeti. Deneyimli öğretmenlerle başarıya ulaşın.",
  keywords:
    "TYT, AYT, LGS, özel ders, matematik, fizik, kimya, biyoloji, Türkçe, tarih, coğrafya",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
