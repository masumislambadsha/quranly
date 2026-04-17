"use client";

import React from "react";
import { useSettings } from "../context/SettingsContext";
import { Ayah } from "../types/quran";
import { Bookmark, Share2, PlayCircle } from "lucide-react";

interface AyahCardProps {
  ayah: Ayah;
}

export function AyahCard({ ayah }: AyahCardProps) {
  const { arabicFont, arabicFontSize, translationFontSize } = useSettings();
  const arabicFontClass =
    arabicFont === "amiri" ? "font-amiri" : "font-noto-arabic";

  return (
    <article className="group relative bg-surface-container-low p-5 sm:p-8 lg:p-12 transition-all duration-500 border border-transparent hover:border-outline-variant/10">
      <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-primary-container opacity-20 group-hover:opacity-100 transition-opacity"></div>

      <div className="flex justify-between items-start mb-6 md:mb-10">
        <div className="bg-surface-container-high text-on-secondary-container px-3 py-1 text-[10px] lg:text-xs font-label rounded-sm tracking-widest uppercase font-bold">
          Verse {ayah.number}
        </div>
        <div className="flex gap-2 sm:gap-4">
          <button
            aria-label="Bookmark"
            className="text-stone-600 hover:text-primary transition-colors cursor-pointer"
          >
            <Bookmark size={18} />
          </button>
          <button
            aria-label="Share"
            className="text-stone-600 hover:text-primary transition-colors cursor-pointer"
          >
            <Share2 size={18} />
          </button>
          <button
            aria-label="Play"
            className="text-stone-600 hover:text-primary transition-colors cursor-pointer"
          >
            <PlayCircle size={18} />
          </button>
        </div>
      </div>

      <div className="text-right mb-10 overflow-hidden">
        <p
          className={`text-primary font-headline tracking-normal arabic-script w-full ${arabicFontClass}`}
          dir="rtl"
          style={{
            fontSize: `clamp(1.5rem, ${arabicFontSize}px, 90vw)`,
            lineHeight: arabicFontSize > 60 ? "1.4" : "1.8",
            wordWrap: "break-word",
          }}
        >
          {ayah.arabic}
        </p>
      </div>

      <div className="max-w-3xl border-l border-outline-variant/10 pl-6 lg:pl-8">
        <p
          className="text-on-surface leading-relaxed font-body italic"
          style={{
            fontSize: `clamp(0.875rem, ${translationFontSize}px, 1.5rem)`,
          }}
        >
          {ayah.translation}
        </p>
      </div>
    </article>
  );
}
