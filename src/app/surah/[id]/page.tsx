import React from "react";
import Link from "next/link";
import { getSurahs, getAyahsBySurah } from "@/lib/quran";
import { AyahCard } from "@/components/AyahCard";
import { ProgressTracker } from "@/components/ProgressTracker";
import { FavouriteButton } from "@/components/FavouriteButton";

export async function generateStaticParams() {
  const surahs = await getSurahs();
  return surahs.map((s) => ({
    id: parseInt(s.index, 10).toString(),
  }));
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function SurahPage({ params }: PageProps) {
  const { id } = await params;
  const surahId = parseInt(id, 10);
  const surahs = await getSurahs();
  const surah = surahs.find((s) => parseInt(s.index, 10) === surahId);
  const ayahs = await getAyahsBySurah(surahId);

  if (!surah) return <div>Surah not found</div>;

  return (
    <div className="pt-24 pb-12 max-w-7xl mx-auto min-h-screen px-6 lg:px-24">
      <ProgressTracker surahId={surahId} />

      <div className="mb-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-primary-fixed-dim hover:text-primary transition-colors text-sm font-label tracking-wide"
        >
          <span className="material-symbols-outlined text-base">
            arrow_back
          </span>
          All Surahs
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-1 gap-12 relative">
        <div className="w-full space-y-8 md:space-y-16">
          <header className="relative overflow-hidden p-6 md:p-12 bg-surface-container-lowest rounded-sm">
            <div className="absolute top-0 right-0 p-4 md:p-8 opacity-10">
              <span className="text-[8rem] md:text-[12rem] font-headline text-primary leading-none">
                {surah.index}
              </span>
            </div>
            <div className="relative z-10">
              <span className="text-primary-container font-label uppercase tracking-[0.2em] text-[10px] md:text-xs">
                Surah {surahId}
              </span>
              <h1 className="text-4xl md:text-7xl font-headline text-on-surface mt-2 mb-4 tracking-tight">
                {surah.title}
              </h1>
              <p className="text-xl md:text-2xl font-body text-secondary italic">
                {surah.titleAr} • {surah.type}
              </p>
              <div className="mt-6">
                <FavouriteButton surahId={surahId} />
              </div>

              {surahId !== 1 && surahId !== 9 && (
                <div className="mt-8 md:mt-12 flex justify-center">
                  <span className="text-2xl md:text-4xl text-primary font-headline py-4 border-y border-outline-variant/10 tracking-[0.2em] md:tracking-[0.5em] arabic-script text-center">
                    بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
                  </span>
                </div>
              )}
            </div>
          </header>

          <section className="space-y-12">
            {ayahs.map((ayah) => (
              <AyahCard key={ayah.number} ayah={ayah} />
            ))}
          </section>

          <div className="pt-20 border-t border-outline-variant/10 flex justify-between items-center text-sm font-label italic text-stone-500">
            {surahId > 1 && (
              <Link
                href={`/surah/${surahId - 1}`}
                className="hover:text-amber-500 transition-all flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-base">
                  arrow_back
                </span>
                Previous Surah
              </Link>
            )}
            <span className="text-xs uppercase tracking-widest text-outline-variant not-italic">
              End of Verse {surah.count}
            </span>
            {surahId < 114 && (
              <Link
                href={`/surah/${surahId + 1}`}
                className="hover:text-amber-500 transition-all flex items-center gap-2"
              >
                Next Surah
                <span className="material-symbols-outlined text-base">
                  arrow_forward
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
