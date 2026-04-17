"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { SettingsPanel } from "./SettingsPanel";
import { Search, Settings, X, Menu } from "lucide-react";

export function MainLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [headerQuery, setHeaderQuery] = useState("");
  const searchRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";

  const handleHeaderSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (headerQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(headerQuery.trim())}`);
      setHeaderQuery("");
      setIsSearchOpen(false);
    }
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setIsSidebarOpen(false);
    setIsSearchOpen(false);
  }, [pathname]);

  return (
    <div className="flex flex-col min-h-screen bg-surface selection:bg-primary/30">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-stone-950/80 backdrop-blur-xl border-b border-amber-500/20 shadow-xl shadow-black/40 transition-all duration-300 ease-in-out">
        <div className="flex justify-between items-center w-full px-4 sm:px-6 lg:px-24 max-w-7xl mx-auto py-3 md:py-4">
          <div className="flex items-center gap-8">
            <Link
              href="/"
              className="text-2xl font-headline font-bold text-amber-500"
            >
              QuranLy
            </Link>
            <div className="hidden sm:flex gap-4 md:gap-6">
              <Link
                href="/"
                className={`${isHome ? "text-amber-400 border-b-2 border-amber-500" : "text-stone-400"} font-serif pb-1 hover:text-amber-200 transition-colors text-sm md:text-base`}
              >
                Home
              </Link>
              <Link
                href="/search"
                className="font-serif text-stone-400 hover:text-amber-200 transition-colors text-sm md:text-base"
              >
                Search
              </Link>
              <Link
                href="/library"
                className="font-serif text-stone-400 hover:text-amber-200 transition-colors text-sm md:text-base"
              >
                Library
              </Link>
            </div>
          </div>
          <div className="flex items-center justify-center gap-2" ref={searchRef}>
            
            <div className="hidden lg:flex items-center">
              {isSearchOpen ? (
                <form
                  onSubmit={handleHeaderSearch}
                  className="relative animate-in fade-in slide-in-from-right-4 duration-300"
                >
                  <input
                    autoFocus
                    className="bg-surface-container-highest border border-amber-500/30 text-on-surface focus:ring-1 focus:ring-amber-500 px-4 py-2 w-64 rounded-full text-sm font-label pr-10"
                    placeholder="Search Surah, Verse..."
                    type="text"
                    value={headerQuery}
                    onChange={(e) => setHeaderQuery(e.target.value)}
                  />
                  <button
                    type="submit"
                    className="absolute right-3 top-2.5 text-amber-500 hover:text-amber-400 transition-colors"
                  >
                    <Search size={16} />
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="text-amber-500 hover:bg-amber-500/10 p-2 rounded-full transition-all flex items-center justify-center border border-amber-500/20"
                  aria-label="Open Search"
                >
                  <Search size={18} />
                </button>
              )}
            </div>

            
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="lg:hidden text-amber-500 hover:bg-amber-500/10 p-2 rounded-full transition-all flex items-center justify-center border border-amber-500/20"
              aria-label="Search"
            >
              <Search size={18} />
            </button>
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="text-amber-500 hover:bg-amber-500/10 p-2 rounded-full transition-all flex items-center justify-center border border-amber-500/20"
              aria-label="Menu"
            >
              {isSidebarOpen ? (
                <X size={18} />
              ) : (
                <>
                  <Settings size={18} className="hidden lg:block" />
                  <Menu size={18} className="lg:hidden" />
                </>
              )}
            </button>
          </div>
        </div>

        
        {isSearchOpen && (
          <div className="lg:hidden border-t border-amber-500/10 px-4 py-3 bg-stone-950/90 animate-in slide-in-from-top duration-300">
            <form
              onSubmit={handleHeaderSearch}
              className="relative flex items-center"
            >
              <Search size={16} className="absolute left-3 text-stone-500" />
              <input
                autoFocus
                className="w-full bg-surface-container-highest border border-amber-500/30 text-on-surface focus:ring-1 focus:ring-amber-500 pl-9 pr-4 py-2 rounded-full text-sm font-label"
                placeholder="Search Surah, Verse..."
                type="text"
                value={headerQuery}
                onChange={(e) => setHeaderQuery(e.target.value)}
              />
            </form>
          </div>
        )}
      </nav>

      <div className="flex-1 flex relative">
        <main
          className={`flex-1 transition-all duration-500 ease-in-out ${isSidebarOpen ? "xl:pr-80" : ""}`}
        >
          {children}
        </main>

        {isSidebarOpen && (
          <div
            className="fixed inset-0 z-60 bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        <aside
          className={`fixed right-0 top-0 h-full lg:h-screen lg:pt-20 z-70 lg:z-40 w-full sm:w-80 bg-stone-900 shadow-2xl shadow-black/80 flex flex-col border-l border-amber-900/10 transition-transform duration-500 ease-in-out ${
            isSidebarOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="lg:hidden p-6 border-b border-amber-900/10 flex justify-between items-center">
            <span className="text-xl font-headline font-bold text-amber-500">
              Settings
            </span>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="text-stone-500 hover:text-stone-300 transition-colors"
            >
              <X size={20} />
            </button>
          </div>
          <SettingsPanel />
        </aside>
      </div>

      <footer
        className={`w-full py-12 bg-stone-950 flex flex-col items-center gap-4 text-center px-4 opacity-80 hover:opacity-100 transition-all duration-500 ${isSidebarOpen ? "xl:pr-80" : ""}`}
      >
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-8">
          <Link
            href="/"
            className="text-stone-400 font-headline text-sm hover:text-amber-500 transition-colors"
          >
            Home
          </Link>
          <Link
            href="/search"
            className="text-stone-400 font-headline text-sm hover:text-amber-500 transition-colors"
          >
            Search
          </Link>
          <Link
            href="/library"
            className="text-amber-500 font-headline text-sm font-bold hover:text-amber-400 transition-colors"
          >
            Library
          </Link>
          <Link
            href="#"
            className="text-stone-600 font-headline text-sm italic hover:text-amber-500 transition-colors"
          >
            Academic References
          </Link>
          <Link
            href="#"
            className="text-stone-600 font-headline text-sm italic hover:text-amber-500 transition-colors"
          >
            Privacy Policy
          </Link>
        </div>
        <p className="text-stone-500 font-serif text-sm italic">
          © 2026 QuranLy Scholarly Editorial Edition.
        </p>
      </footer>
    </div>
  );
}
