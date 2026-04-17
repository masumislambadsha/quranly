"use client";

import React from "react";
import { useSettings } from "../context/SettingsContext";
import Link from "next/link";
import { Type, Languages, Palette, HelpCircle, Shield, Home, Search, Library } from "lucide-react";

export function SettingsPanel() {
  const {
    arabicFont,
    setArabicFont,
    arabicFontSize,
    setArabicFontSize,
    translationFontSize,
    setTranslationFontSize,
  } = useSettings();

  return (
    <div className="flex flex-col h-full bg-stone-900">
      <div className="flex-1 custom-scrollbar overflow-y-auto p-6 space-y-8">
        
        <nav className="lg:hidden space-y-1 mb-6">
          <p className="text-[10px] font-label uppercase tracking-[0.2em] text-stone-500 mb-2 px-4">
            Navigation
          </p>
          <Link
            href="/"
            className="flex items-center gap-4 text-stone-400 px-4 py-3 rounded-sm hover:bg-stone-800/50 hover:text-amber-200 transition-all"
          >
            <Home size={18} />
            <span className="font-headline">Home</span>
          </Link>
          <Link
            href="/search"
            className="flex items-center gap-4 text-stone-400 px-4 py-3 rounded-sm hover:bg-stone-800/50 hover:text-amber-200 transition-all"
          >
            <Search size={18} />
            <span className="font-headline">Search</span>
          </Link>
          <Link
            href="/library"
            className="flex items-center gap-4 text-stone-400 px-4 py-3 rounded-sm hover:bg-stone-800/50 hover:text-amber-200 transition-all"
          >
            <Library size={18} />
            <span className="font-headline">Library</span>
          </Link>
          <div className="h-px bg-amber-500/10 mt-6 mx-4"></div>
        </nav>

        <div className="bg-stone-800 text-amber-400 border-l-4 border-amber-500 px-4 py-4 flex items-center gap-4">
          <Type size={18} />
          <span className="font-headline">Font Settings</span>
        </div>

        <div className="space-y-4 px-4">
          <label className="text-xs font-label uppercase tracking-widest text-stone-500 font-bold opacity-60">
            Manuscript Script
          </label>
          <div className="flex p-1 bg-stone-950/50 rounded-sm border border-outline-variant/10">
            <button
              onClick={() => setArabicFont("amiri")}
              className={`flex-1 py-2.5 text-sm font-headline transition-all duration-300 ${
                arabicFont === "amiri"
                  ? "bg-amber-500/10 text-amber-500 shadow-[inset_0_0_10px_rgba(242,202,80,0.1)]"
                  : "text-stone-500 hover:text-stone-300"
              }`}
            >
              Amiri
            </button>
            <div className="w-[1px] bg-outline-variant/10 self-stretch my-2"></div>
            <button
              onClick={() => setArabicFont("noto")}
              className={`flex-1 py-2.5 text-sm font-headline transition-all duration-300 ${
                arabicFont === "noto"
                  ? "bg-amber-500/10 text-amber-500 shadow-[inset_0_0_10px_rgba(242,202,80,0.1)]"
                  : "text-stone-500 hover:text-stone-300"
              }`}
            >
              Noto Naskh
            </button>
          </div>
        </div>

        <div className="space-y-6 px-4">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-xs font-label uppercase tracking-widest text-stone-500">
                Arabic Text Size
              </label>
              <span className="text-[10px] text-amber-500 font-label">
                {arabicFontSize}px
              </span>
            </div>
            <input
              type="range"
              min="20"
              max="100"
              value={arabicFontSize}
              onChange={(e) => setArabicFontSize(parseInt(e.target.value))}
              className="w-full h-1 bg-stone-800 accent-amber-500 appearance-none rounded-full cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-stone-600 font-label">
              <span>MED</span>
              <span>EX-LARGE</span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-xs font-label uppercase tracking-widest text-stone-500">
                Translation Size
              </label>
              <span className="text-[10px] text-amber-500 font-label">
                {translationFontSize}px
              </span>
            </div>
            <input
              type="range"
              min="14"
              max="40"
              value={translationFontSize}
              onChange={(e) => setTranslationFontSize(parseInt(e.target.value))}
              className="w-full h-1 bg-stone-800 accent-amber-500 appearance-none rounded-full cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-stone-600 font-label">
              <span>REG</span>
              <span>LITERARY</span>
            </div>
          </div>
        </div>

        <nav className="space-y-2">
          <Link
            href="#"
            className="flex items-center gap-4 text-stone-400 px-4 py-3 hover:bg-stone-800/50 hover:text-amber-200 transition-all"
          >
            <Languages size={18} />
            <span className="font-headline">Translations</span>
          </Link>
          <Link
            href="#"
            className="flex items-center gap-4 text-stone-400 px-4 py-3 hover:bg-stone-800/50 hover:text-amber-200 transition-all"
          >
            <Palette size={18} />
            <span className="font-headline">Themes</span>
          </Link>
        </nav>

        <div className="pt-8 border-t border-outline-variant/10 space-y-2">
          <Link
            href="#"
            className="flex items-center gap-4 text-stone-400 px-4 py-2 hover:text-amber-200 transition-all text-sm"
          >
            <HelpCircle size={16} />
            <span className="font-headline italic">Help</span>
          </Link>
          <Link
            href="#"
            className="flex items-center gap-4 text-stone-400 px-4 py-2 hover:text-amber-200 transition-all text-sm"
          >
            <Shield size={16} />
            <span className="font-headline italic">Privacy</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
