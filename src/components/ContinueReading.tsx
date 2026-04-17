"use client";

import React, { useEffect, useState } from 'react';
import { SurahMeta } from '@/types/quran';
import { getSurahs } from '@/lib/quran';
import Link from 'next/link';

export function ContinueReading() {
  const [lastSurah, setLastSurah] = useState<SurahMeta | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('last-visited-surah');
    if (stored) {
      try {
        const index = parseInt(stored, 10);
        getSurahs().then(surahs => {
          const found = surahs.find(s => parseInt(s.index, 10) === index);
          if (found) setLastSurah(found);
        });
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const displaySurah = lastSurah || { title: 'Al-Fatihah', index: '001' };

  return (
    <div className="lg:col-span-7 bg-surface-container-low p-12 relative overflow-hidden flex flex-col justify-end min-h-[400px]">
      <div className="absolute top-0 right-0 p-8 opacity-10">
        <span className="arabic-script text-[12rem] text-primary">قرآن</span>
      </div>
      <div className="relative z-10">
        <span className="text-primary font-label tracking-[0.3em] uppercase text-xs mb-4 block">
          {lastSurah ? 'Continue Study' : 'Start Your Journey'}
        </span>
        <h2 className="text-4xl font-headline font-bold text-on-surface mb-6 leading-tight">
          {lastSurah ? 'Return to the Sacred Text' : 'Explore the Light of Revelation'} <br />
          <span className="italic text-primary-fixed-dim">Surah {displaySurah.title}: {parseInt(displaySurah.index, 10)}</span>
        </h2>
        <Link 
          href={`/surah/${parseInt(displaySurah.index, 10)}`}
          className="bg-gradient-to-tr from-primary to-primary-container text-on-primary px-8 py-3 font-label font-semibold text-sm rounded-sm hover:brightness-110 transition-all inline-block text-center"
        >
          {lastSurah ? 'Continue Reading' : 'Start Reading'}
        </Link>
      </div>
    </div>
  );
}
