"use client";

import { useEffect } from 'react';

export function ProgressTracker({ surahId }: { surahId: number }) {
  useEffect(() => {
    localStorage.setItem('last-visited-surah', surahId.toString());
  }, [surahId]);

  return null;
}
