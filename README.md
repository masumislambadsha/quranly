# QuranLy

An editorial web edition of the Noble Qur'an, designed for scholarly reflection and spiritual clarity.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router, React Compiler)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)
- Deployed on [Vercel](https://vercel.com/)

## Features

- Browse all 114 Surahs with Arabic text and English translation
- Surah search
- Reading progress tracker
- Save Surahs to your personal Library (persisted in localStorage)
- Adjustable Arabic font (Amiri / Noto Naskh) and font sizes
- Dark editorial UI with Material Symbols icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
  app/          # Next.js routes (home, surah/[id], search, library)
  components/   # UI components
  context/      # SettingsContext (fonts, favourites)
  lib/          # Data access (quran.ts)
  types/        # TypeScript types
public/
  source/       # Surah JSON data and audio files
```

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Production build         |
| `npm run start` | Start production server  |
| `npm run lint`  | Run ESLint               |
