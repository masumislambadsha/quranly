"use client";

import React, { useState, useEffect } from "react";
import { BookOpen, Plus, Minus } from "lucide-react";

export function PartTracker() {
  const [currentPart, setCurrentPart] = useState(1);

  useEffect(() => {
    const stored =
      localStorage.getItem("reading-progress") ||
      localStorage.getItem("juz-progress");
    if (stored) setCurrentPart(parseInt(stored, 10));
  }, []);

  const handleUpdate = (increment: boolean) => {
    const next = increment
      ? Math.min(30, currentPart + 1)
      : Math.max(1, currentPart - 1);
    setCurrentPart(next);
    localStorage.setItem("reading-progress", next.toString());
  };

  const progress = (currentPart / 30) * 100;

  return (
    <div className="bg-surface-container-lowest p-8 flex-1 flex flex-col justify-center items-center text-center border border-outline-variant/10 font-label">
      <BookOpen size={36} className="text-primary mb-4" />
      <h4 className="text-xl font-headline font-bold text-on-surface">
        Daily Reading Progress
      </h4>
      <div className="flex items-center gap-4 mt-2">
        <button
          onClick={() => handleUpdate(false)}
          className="text-stone-500 hover:text-primary transition-colors"
          aria-label="Decrease"
        >
          <Minus size={16} />
        </button>
        <p className="text-sm text-on-secondary-container tracking-widest uppercase font-bold">
          Part {currentPart} of 30 Completed
        </p>
        <button
          onClick={() => handleUpdate(true)}
          className="text-stone-500 hover:text-primary transition-colors"
          aria-label="Increase"
        >
          <Plus size={16} />
        </button>
      </div>
      <div className="w-full h-1 bg-surface-container-highest mt-6 relative overflow-hidden">
        <div
          className="absolute left-0 top-0 h-full bg-primary shadow-[0_0_10px_rgba(242,202,80,0.4)] transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
