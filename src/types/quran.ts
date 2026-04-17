export type SurahMeta = {
  index: string;      // "001", "002"...
  title: string;      // English: "Al-Fatiha"
  titleAr: string;    // Arabic: "الفاتحة"
  count: number;      // 7
  place: string;      // "Mecca"
  type: string;       // "Makkiyah"
  pages: string;
};

export type Ayah = {
  number: number;     // 1, 2, 3...
  arabic: string;     // Arabic text
  translation: string; // English translation
  surahIndex: number;  // 1, 2, 3...
};

export type SurahDetail = SurahMeta & {
  ayahs: Ayah[];
};
