import type { Metadata } from "next";
import { Noto_Serif, Newsreader, Amiri_Quran, Noto_Naskh_Arabic } from "next/font/google";
import "./globals.css";
import { SettingsProvider } from "@/context/SettingsContext";
import { MainLayout } from "@/components/MainLayout";

const notoSerif = Noto_Serif({
  subsets: ["latin"],
  variable: "--font-headline",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-body",
});

const amiri = Amiri_Quran({
  subsets: ["arabic"],
  weight: "400",
  variable: "--font-amiri",
});

const notoNaskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: "400",
  variable: "--font-noto-arabic",
});

export const metadata: Metadata = {
  title: "QuranLy - Al-Qur'an",
  description: "The Noble Recitation. An editorial edition dedicated to scholarly reflection and spiritual clarity.",
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className={`${notoSerif.variable} ${newsreader.variable} ${amiri.variable} ${notoNaskh.variable} font-body bg-[#131313] text-[#e5e2e1] antialiased h-full`}>
        <SettingsProvider>
          <MainLayout>
            {children}
          </MainLayout>
        </SettingsProvider>
      </body>
    </html>
  );
}
