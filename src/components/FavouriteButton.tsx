"use client";

import { useSettings } from "@/context/SettingsContext";

export function FavouriteButton({ surahId }: { surahId: number }) {
  const { isFavourite, toggleFavourite } = useSettings();
  const fav = isFavourite(surahId);

  return (
    <button
      onClick={() => toggleFavourite(surahId)}
      aria-label={fav ? "Remove from favourites" : "Add to favourites"}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-sm border text-sm font-label tracking-wide transition-all duration-200 ${
        fav
          ? "border-amber-500 text-amber-500 bg-amber-500/10 hover:bg-amber-500/20"
          : "border-stone-700 text-stone-400 hover:border-amber-500/50 hover:text-amber-400"
      }`}
    >
      <span
        className="material-symbols-outlined text-base"
        style={{ fontVariationSettings: fav ? "'FILL' 1" : "'FILL' 0" }}
      >
        bookmark
      </span>
      {fav ? "Saved to Library" : "Save to Library"}
    </button>
  );
}
