"use client";

import Link from "next/link";
import { useSettings } from "@/context/SettingsContext";
import { useEffect, useState } from "react";
import { SurahMeta } from "@/types/quran";

export default function LibraryPage() {
  const { favourites, toggleFavourite } = useSettings();
  const [surahs, setSurahs] = useState<SurahMeta[]>([]);

  useEffect(() => {
    fetch("/source/surah.json")
      .then((r) => r.json())
      .then(setSurahs);
  }, []);

  const favouriteSurahs = surahs.filter((s) =>
    favourites.includes(parseInt(s.index, 10)),
  );

  return (
    <main className="pt-24 pb-12 px-6 lg:px-24 max-w-7xl mx-auto min-h-screen">
      <header className="mb-16">
        <p className="text-primary-container font-label uppercase tracking-[0.2em] text-xs mb-2">
          Your Collection
        </p>
        <h1 className="text-5xl lg:text-7xl font-headline text-on-surface tracking-tight">
          Library
        </h1>
        <p className="text-on-secondary-container font-body italic mt-3 opacity-70">
          Surahs you&apos;ve saved for quick access.
        </p>
      </header>

      {favouriteSurahs.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 gap-6 text-center">
          <span
            className="material-symbols-outlined text-6xl text-stone-700"
            style={{ fontVariationSettings: "'FILL' 0" }}
          >
            bookmark
          </span>
          <p className="text-stone-500 font-body italic text-lg">
            No saved surahs yet.
          </p>
          <p className="text-stone-600 font-body text-sm max-w-sm">
            Open any surah and tap &ldquo;Save to Library&rdquo; to add it here.
          </p>
          <Link
            href="/"
            className="mt-4 inline-flex items-center gap-2 text-amber-500 hover:text-amber-400 text-sm font-label tracking-wide transition-colors"
          >
            <span className="material-symbols-outlined text-base">
              arrow_back
            </span>
            Browse Surahs
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favouriteSurahs.map((surah) => {
            const index = parseInt(surah.index, 10);
            return (
              <div
                key={surah.index}
                className="group relative bg-surface-container-low hover:bg-surface-container-high transition-all duration-300 flex justify-between items-center p-6"
              >
                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-amber-500/50 group-hover:bg-amber-500 transition-colors" />
                <Link
                  href={`/surah/${index}`}
                  className="flex items-center gap-4 flex-1 min-w-0"
                >
                  <div className="w-10 h-10 rounded-full border border-amber-500/50 text-amber-500 bg-surface-container-lowest flex items-center justify-center font-bold text-sm shrink-0">
                    {index}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xl font-headline font-bold text-on-surface truncate">
                      {surah.title}
                    </h3>
                    <p className="text-xs font-body text-on-secondary-container uppercase tracking-widest">
                      {surah.count} Ayahs
                    </p>
                  </div>
                </Link>
                <div className="flex items-center gap-4 ml-4 shrink-0">
                  <div className="text-right hidden sm:block">
                    <span className="arabic-script text-amber-500 block leading-none">
                      {surah.titleAr}
                    </span>
                    <span className="text-[10px] font-body text-outline-variant italic">
                      {surah.type}
                    </span>
                  </div>
                  <button
                    onClick={() => toggleFavourite(index)}
                    aria-label="Remove from library"
                    className="text-stone-600 hover:text-red-400 transition-colors p-1"
                  >
                    <span
                      className="material-symbols-outlined text-lg"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      bookmark_remove
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
