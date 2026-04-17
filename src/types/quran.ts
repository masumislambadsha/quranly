export type SurahMeta = {
  index: string;
  title: string;
  titleAr: string;
  count: number;
  place: string;
  type: string;
  pages: string;
};

export type Ayah = {
  number: number;
  arabic: string;
  translation: string;
  surahIndex: number;
};

export type SurahDetail = SurahMeta & {
  ayahs: Ayah[];
};
