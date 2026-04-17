import Link from 'next/link';
import { SurahMeta } from '../types/quran';

interface SurahCardProps {
  surah: SurahMeta;
}

export function SurahCard({ surah }: SurahCardProps) {
  const index = parseInt(surah.index, 10);
  const isSpecial = index === 36; 

  return (
    <Link
      href={`/surah/${index}`}
      className={`group relative p-4 sm:p-6 transition-all duration-300 cursor-pointer flex justify-between items-center ${
        isSpecial
        ? 'bg-surface-container-lowest border border-outline-variant/20 hover:bg-surface-container-high'
        : 'bg-surface-container-low hover:bg-surface-container-high'
      }`}
    >
      <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-primary-container opacity-50 group-hover:opacity-100 transition-opacity"></div>

      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-full border flex items-center justify-center font-bold text-sm ${
          isSpecial
          ? 'border-primary text-primary bg-surface-container-high'
          : 'border-primary-container text-primary bg-surface-container-lowest'
        }`}>
          {index}
        </div>
        <div>
          <h3 className="text-xl font-headline font-bold text-on-surface">
            {surah.title}
          </h3>
          <p className="text-xs font-body text-on-secondary-container uppercase tracking-widest">
            {surah.count} Ayahs
          </p>
        </div>
      </div>

      <div className="text-right">
        <span className="arabic-script text-primary block leading-none">{surah.titleAr}</span>
        <span className="text-[10px] font-body text-outline-variant italic">{surah.type}</span>
      </div>
    </Link>
  );
}
