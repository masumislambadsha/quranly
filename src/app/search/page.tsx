"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Ayah, SurahMeta } from "@/types/quran";
import { getSurahs } from "@/lib/quran";
import { useSettings } from "@/context/SettingsContext";
import Link from "next/link";
import { Search, ArrowRight, Bookmark, SearchX, Loader2 } from "lucide-react";

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const { arabicFontSize, translationFontSize, arabicFont } = useSettings();
  const arabicFontClass =
    arabicFont === "amiri" ? "font-amiri" : "font-noto-arabic";

  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<Ayah[]>([]);
  const [loading, setLoading] = useState(false);
  const [surahs, setSurahs] = useState<SurahMeta[]>([]);

  useEffect(() => {
    getSurahs().then(setSurahs);
  }, []);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const res = await fetch(
        `/api/search?q=${encodeURIComponent(query.trim())}`,
      );
      const data = await res.json();
      setResults(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
      handleSearch();
    }
  }, [initialQuery]);

  return (
    <main className="pt-24 md:pt-32 pb-24 px-4 sm:px-6 md:px-12 lg:px-24">
      <header className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
        <h1 className="font-headline text-4xl md:text-6xl text-primary mb-6 md:mb-8 tracking-tight px-4">
          Search the Sacred Text
        </h1>
        <div className="relative group px-2 sm:px-0">
          <form
            className="relative flex flex-col md:flex-row gap-3 md:gap-4 items-center bg-surface-container-highest p-2 md:p-3 rounded-sm shadow-2xl"
            onSubmit={handleSearch}
          >
            <div className="flex-1 flex items-center px-2 md:px-4 w-full">
              <Search size={18} className="text-outline shrink-0" />
              <input
                className="w-full bg-transparent border-none focus:ring-0 text-on-surface text-xl md:py-4 p-2 md:px-4 font-body placeholder:text-outline/50"
                placeholder="Enter keywords, verses, or subjects..."
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <button
              className="gold-gradient md:px-12 md:py-4 py-3 text-on-primary font-bold text-lg rounded-sm w-full md:w-auto shadow-lg hover:brightness-110 transition-all flex items-center justify-center gap-2"
              type="submit"
            >
              {loading ? (
                <Loader2 size={20} className="animate-spin" />
              ) : (
                "Search"
              )}
            </button>
          </form>
        </div>
      </header>

      <section className="max-w-6xl mx-auto">
        {(results.length > 0 || loading) && (
          <div className="flex justify-between items-end mb-8 border-b border-outline-variant/10 pb-4">
            <p className="text-stone-500 font-label italic">
              Showing {results.length} results for{" "}
              <span className="text-amber-500">&quot;{query}&quot;</span>
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {results.map((ayah) => {
            const surah = surahs.find(
              (s) => parseInt(s.index, 10) === ayah.surahIndex,
            );
            return (
              <div
                key={`${ayah.surahIndex}-${ayah.number}`}
                className="bg-surface-container-lowest p-8 relative flex flex-col gap-6 group hover:bg-surface-container-low transition-all duration-500 border-l-2 border-primary-container/40"
              >
                <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-10 transition-opacity">
                  <span className="text-6xl font-headline text-primary">
                    {ayah.surahIndex}
                  </span>
                </div>
                <div className="flex justify-between items-start">
                  <div className="flex flex-col">
                    <span className="text-primary font-label uppercase tracking-widest text-[10px] mb-1">
                      {surah?.title || "Surah"}
                    </span>
                    <h3 className="text-xl font-headline font-bold text-on-surface">
                      Verse {ayah.number}
                    </h3>
                  </div>
                  <span className="arabic-script text-primary text-2xl">
                    {surah?.titleAr}
                  </span>
                </div>
                <div className="flex flex-col gap-4 overflow-hidden">
                  <p
                    className={`text-primary leading-[1.8] font-headline text-right arabic-script w-full ${arabicFontClass}`}
                    dir="rtl"
                    style={{
                      fontSize: `clamp(1.5rem, ${arabicFontSize}px, 90vw)`,
                    }}
                  >
                    {ayah.arabic}
                  </p>
                  <p
                    className="text-on-surface/80 italic font-body border-l border-outline-variant/20 pl-4"
                    style={{
                      fontSize: `clamp(0.875rem, ${translationFontSize}px, 1.25rem)`,
                    }}
                  >
                    {ayah.translation}
                  </p>
                </div>
                <div className="mt-auto pt-6 flex justify-between items-center">
                  <Link
                    href={`/surah/${ayah.surahIndex}`}
                    className="text-primary-fixed-dim hover:text-primary font-headline text-sm flex items-center gap-2 group/link"
                  >
                    Open Full Context
                    <ArrowRight
                      size={14}
                      className="group-hover/link:translate-x-1 transition-transform"
                    />
                  </Link>
                  <button
                    aria-label="Bookmark"
                    className="text-outline-variant cursor-pointer hover:text-primary transition-colors"
                  >
                    <Bookmark size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {!loading && query.length > 0 && results.length === 0 && (
          <div className="text-center py-24 bg-surface-container-low border border-outline-variant/10 rounded-sm">
            <SearchX size={56} className="text-outline-variant mx-auto mb-4" />
            <h3 className="text-2xl font-headline text-on-surface mb-2">
              No Verses Found
            </h3>
            <p className="text-stone-500 font-label italic">
              Try different keywords or check your spelling.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-32 text-center text-primary italic font-body uppercase tracking-widest">
          Entering the Sacred Library...
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
