import { SurahMeta, Ayah } from "../types/quran";

// Dynamic imports for server-side only modules to prevent bundling in browser
let fs: any;
if (typeof window === "undefined") {
  fs = require("fs");
}

function getDataPath(relativePath: string) {
  // Use string concatenation instead of path.join to avoid Turbopack
  // treating this as a broad file pattern and over-bundling public/
  const cwd = process.cwd();
  const normalized = relativePath.startsWith("/")
    ? relativePath
    : "/" + relativePath;
  return cwd + "/public" + normalized;
}

let cachedSurahs: SurahMeta[] | null = null;

export async function getSurahs(): Promise<SurahMeta[]> {
  if (cachedSurahs) return cachedSurahs;

  try {
    let surahs: any[];

    if (typeof window === "undefined" && fs) {
      // Server-side
      const filePath = getDataPath("/source/surah.json");
      const data = fs.readFileSync(filePath, "utf8");
      surahs = JSON.parse(data);
    } else {
      // Client-side
      const res = await fetch("/source/surah.json");
      if (!res.ok) throw new Error("Failed to fetch surah list");
      surahs = await res.json();
    }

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
    console.error("Error getting surahs:", error);
    return [];
  }
}

export async function getAyahsBySurah(surahIndex: number): Promise<Ayah[]> {
  const surahRelativePath = `/source/surah/surah_${surahIndex}.json`;
  const transRelativePath = `/source/translation/en/en_translation_${surahIndex}.json`;

  try {
    let surahData: any;
    let transData: any;

    if (typeof window === "undefined" && fs) {
      // Server-side
      surahData = JSON.parse(
        fs.readFileSync(getDataPath(surahRelativePath), "utf8"),
      );
      transData = JSON.parse(
        fs.readFileSync(getDataPath(transRelativePath), "utf8"),
      );
    } else {
      // Client-side
      const [surahRes, transRes] = await Promise.all([
        fetch(surahRelativePath),
        fetch(transRelativePath),
      ]);
      if (!surahRes.ok || !transRes.ok)
        throw new Error("Failed to fetch ayahs");
      surahData = await surahRes.json();
      transData = await transRes.json();
    }

    const ayahs: Ayah[] = [];
    const verses = surahData.verse;
    const translations = transData.verse;

    Object.keys(verses).forEach((key) => {
      const number = parseInt(key.split("_")[1], 10);
      ayahs.push({
        number,
        arabic: verses[key],
        translation: translations[key] || "",
        surahIndex,
      });
    });

    return ayahs.sort((a, b) => a.number - b.number);
  } catch (error) {
    console.error(`Error getting ayahs for surah ${surahIndex}:`, error);
    return [];
  }
}

export async function searchAyahs(query: string): Promise<Ayah[]> {
  if (!query) return [];
  const lowercaseQuery = query.toLowerCase();

  const surahs = await getSurahs();
  let results: Ayah[] = [];

  const allResults = await Promise.all(
    surahs.slice(0, 30).map((s) => getAyahsBySurah(parseInt(s.index, 10))),
  );

  allResults.forEach((ayahs) => {
    const matches = ayahs.filter((a) =>
      a.translation.toLowerCase().includes(lowercaseQuery),
    );
    results = results.concat(matches);
  });

  return results.slice(0, 50);
}
