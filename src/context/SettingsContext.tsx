"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type FontKey = "amiri" | "noto";

interface SettingsContextType {
  arabicFont: FontKey;
  arabicFontSize: number;
  translationFontSize: number;
  setArabicFont: (font: FontKey) => void;
  setArabicFontSize: (size: number) => void;
  setTranslationFontSize: (size: number) => void;
  favourites: number[];
  toggleFavourite: (surahId: number) => void;
  isFavourite: (surahId: number) => boolean;
}

const SettingsContext = createContext<SettingsContextType | undefined>(
  undefined,
);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [arabicFont, setArabicFont] = useState<FontKey>("amiri");
  const [arabicFontSize, setArabicFontSize] = useState(28);
  const [translationFontSize, setTranslationFontSize] = useState(16);
  const [favourites, setFavourites] = useState<number[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("quran-settings");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.arabicFont) setArabicFont(parsed.arabicFont);
        if (parsed.arabicFontSize) setArabicFontSize(parsed.arabicFontSize);
        if (parsed.translationFontSize)
          setTranslationFontSize(parsed.translationFontSize);
        if (parsed.favourites) setFavourites(parsed.favourites);
      } catch (e) {
        console.error("Failed to parse settings", e);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(
        "quran-settings",
        JSON.stringify({
          arabicFont,
          arabicFontSize,
          translationFontSize,
          favourites,
        }),
      );
    }
  }, [arabicFont, arabicFontSize, translationFontSize, favourites, isLoaded]);

  const toggleFavourite = (surahId: number) => {
    setFavourites((prev) =>
      prev.includes(surahId)
        ? prev.filter((id) => id !== surahId)
        : [...prev, surahId],
    );
  };

  const isFavourite = (surahId: number) => favourites.includes(surahId);

  return (
    <SettingsContext.Provider
      value={{
        arabicFont,
        arabicFontSize,
        translationFontSize,
        setArabicFont,
        setArabicFontSize,
        setTranslationFontSize,
        favourites,
        toggleFavourite,
        isFavourite,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }
  return context;
}
