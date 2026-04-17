"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { SettingsPanel } from './SettingsPanel';

export function MainLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [headerQuery, setHeaderQuery] = useState('');
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === '/';

  const handleHeaderSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (headerQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(headerQuery.trim())}`);
      setHeaderQuery('');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface selection:bg-primary/30">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-stone-950/80 backdrop-blur-xl border-b border-amber-500/20 shadow-xl shadow-black/40 flex justify-between items-center px-8 py-4 transition-all duration-300 ease-in-out ">
       <div className=" flex justify-between items-center w-full px-6 lg:px-24 max-w-7xl mx-auto">
         <div className="flex items-center gap-8">
          <Link href="/" className="text-2xl font-headline font-bold text-amber-500">
            QuranLy
          </Link>
          <div className="hidden md:flex gap-6">
            <Link href="/" className={`${isHome ? 'text-amber-400 border-b-2 border-amber-500' : 'text-stone-400'} font-serif pb-1 hover:text-amber-200 transition-colors`}>Home</Link>
            <Link href="/search" className="font-serif text-stone-400 hover:text-amber-200 transition-colors">Search</Link>
            <Link href="/library" className="font-serif text-stone-400 hover:text-amber-200 transition-colors">Library</Link>
          </div>
        </div>
        <div className="flex items-center justify-center gap-4">
          <form onSubmit={handleHeaderSearch} className="relative hidden lg:block">
            <input
              className="bg-surface-container-highest border-none text-on-surface-variant focus:ring-1 focus:ring-primary px-4 py-2 w-64 rounded-sm text-sm font-label lg:pr-10"
              placeholder="Search Surah, Part, or Verse..."
              type="text"
              value={headerQuery}
              onChange={(e) => setHeaderQuery(e.target.value)}
            />
            <button type="submit" className="material-symbols-outlined absolute right-3 top-2 text-primary-fixed-dim text-xl hover:text-primary transition-colors">
              search
            </button>
          </form>
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="text-amber-500 hover:bg-amber-500/10 p-2 rounded-full transition-all flex items-center justify-center border border-amber-500/20"
          >
            <span className="material-symbols-outlined">{isSidebarOpen ? 'close' : 'settings'}</span>
          </button>
        </div>
       </div>
      </nav>

      <div className="flex-1 flex relative">
        <main className={`flex-1 transition-all duration-500 ease-in-out ${isSidebarOpen ? 'xl:pr-80' : ''}`}>
          {children}
        </main>

        {isSidebarOpen && (
          <div
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        <aside
          className={`fixed right-0 top-0 h-full lg:h-screen lg:pt-20 z-[70] lg:z-40 w-80 bg-stone-900 shadow-2xl shadow-black/80 flex flex-col border-l border-amber-900/10 transition-transform duration-500 ease-in-out ${
            isSidebarOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="lg:hidden p-6 border-b border-amber-900/10 flex justify-between items-center">
             <span className="text-xl font-headline font-bold text-amber-500">Settings</span>
             <button onClick={() => setIsSidebarOpen(false)} className="text-stone-500">
                <span className="material-symbols-outlined">close</span>
             </button>
          </div>
          <SettingsPanel />
        </aside>
      </div>

      <footer className={`w-full py-12 bg-stone-950 flex flex-col items-center gap-4 text-center px-4 opacity-80 hover:opacity-100 transition-all duration-500 ${isSidebarOpen ? 'xl:pr-80' : ''}`}>
        <div className="flex gap-8 mb-4">
          <Link href="#" className="text-stone-600 font-headline text-sm italic hover:text-amber-500 transition-colors">Academic References</Link>
          <Link href="#" className="text-stone-600 font-headline text-sm italic hover:text-amber-500 transition-colors">Privacy Policy</Link>
          <Link href="#" className="text-stone-600 font-headline text-sm italic hover:text-amber-500 transition-colors">Contact</Link>
        </div>
        <p className="text-stone-500 font-serif text-sm italic">© 2026 QuranLy Scholarly Editorial Edition.</p>
      </footer>
    </div>
  );
}
