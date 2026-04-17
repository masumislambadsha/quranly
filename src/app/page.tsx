import { getSurahs } from '@/lib/quran';
import { SurahCard } from '@/components/SurahCard';
import { ContinueReading } from '@/components/ContinueReading';
import { PartTracker } from '@/components/PartTracker';

export default async function HomePage() {
  const surahs = await getSurahs();

  return (
    <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-24 max-w-7xl mx-auto">
      <header className="mb-12 md:mb-16 text-center">
        <h1 className="text-5xl md:text-8xl font-headline font-bold text-primary tracking-tighter mb-4">Al-Qur&apos;an</h1>
        <p className="text-on-secondary-container font-body italic text-base md:text-lg max-w-2xl mx-auto opacity-80 leading-relaxed px-4">
          The Noble Recitation. An editorial edition dedicated to scholarly reflection and spiritual clarity.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 font-noto-arabic">
        {surahs.map((surah) => (
          <SurahCard key={surah.index} surah={surah} />
        ))}
      </div>

      <section className="mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <ContinueReading />
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="bg-surface-container-high p-8 flex-1 border-l-4 border-tertiary">
            <h4 className="text-lg font-headline font-bold text-on-surface mb-2">Manuscript Notes</h4>
            <p className="text-on-secondary-container italic font-body">The editorial revisions for the Warsh recitation are now available for comparison in the library section.</p>
          </div>
          <PartTracker />
        </div>
      </section>
    </main>
  );
}
