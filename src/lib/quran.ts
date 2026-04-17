import { SurahMeta, Ayah } from '../types/quran';

function getBaseUrl() {
  if (typeof window !== 'undefined') return '';
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
}

let cachedSurahs: SurahMeta[] | null = null;

export async function getSurahs(): Promise<SurahMeta[]> {
  if (cachedSurahs) return cachedSurahs;

  const baseUrl = getBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/source/surah.json`);
    if (!res.ok) throw new Error('Failed to fetch surah list');

    const surahs: any[] = await res.json();
    cachedSurahs = surahs.map((s) => ({
      index: s.index,
      title: s.title,
      titleAr: s.titleAr,
      count: s.count,
      place: s.place,
      type: s.type,
      pages: s.pages,
    }));

    return cachedSurahs!;
  } catch (error) {
    console.error('Error fetching surah.json:', error);
    return [];
  }
}

export async function getAyahsBySurah(surahIndex: number): Promise<Ayah[]> {
  const baseUrl = getBaseUrl();
  const surahPath = `/source/surah/surah_${surahIndex}.json`;
  const transPath = `/source/translation/en/en_translation_${surahIndex}.json`;

  try {
    const [surahRes, transRes] = await Promise.all([
      fetch(`${baseUrl}${surahPath}`),
      fetch(`${baseUrl}${transPath}`)
    ]);

    if (!surahRes.ok || !transRes.ok) {
      console.warn(`Could not find data for surah ${surahIndex}`);
      return [];
    }

    const surahData = await surahRes.json();
    const transData = await transRes.json();

    const ayahs: Ayah[] = [];
    const verses = surahData.verse;
    const translations = transData.verse;

    Object.keys(verses).forEach((key) => {
      const number = parseInt(key.split('_')[1], 10);
      ayahs.push({
        number,
        arabic: verses[key],
        translation: translations[key] || '',
        surahIndex,
      });
    });

    return ayahs.sort((a, b) => a.number - b.number);
  } catch (error) {
    console.error(`Error fetching ayahs for surah ${surahIndex}:`, error);
    return [];
  }
}

export async function searchAyahs(query: string): Promise<Ayah[]> {
  if (!query) return [];
  const lowercaseQuery = query.toLowerCase();


  const surahs = await getSurahs();
  let results: Ayah[] = [];

  const allResults = await Promise.all(
    surahs.slice(0, 30).map(s => getAyahsBySurah(parseInt(s.index, 10)))
  );

  allResults.forEach(ayahs => {
    const matches = ayahs.filter(a => a.translation.toLowerCase().includes(lowercaseQuery));
    results = results.concat(matches);
  });

  return results.slice(0, 50);
}
