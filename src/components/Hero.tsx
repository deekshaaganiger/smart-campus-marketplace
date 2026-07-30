'use client';

import React from 'react';
import { BookOpen, Cpu, Wrench, Sparkles, ArrowRight } from 'lucide-react';
import { Category } from '@/types/listing';

interface HeroProps {
  selectedCategory: Category | 'All';
  onSelectCategory: (category: Category | 'All') => void;
}

export default function Hero({ selectedCategory, onSelectCategory }: HeroProps) {
  const categories: { name: Category | 'All'; icon: React.ReactNode; label: string }[] = [
    { name: 'All', icon: <Sparkles className="w-4 h-4" />, label: 'All Items' },
    { name: 'Books', icon: <BookOpen className="w-4 h-4" />, label: 'Textbooks & Notes' },
    { name: 'Electronics', icon: <Cpu className="w-4 h-4" />, label: 'Electronics & Calculators' },
    { name: 'Lab Equipment', icon: <Wrench className="w-4 h-4" />, label: 'Lab Kits & Tools' },
  ];

  return (
    <section className="relative overflow-hidden py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Exclusive for BCA College Students</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
          Campus Gear, <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-teal-300">Student Prices</span>
        </h1>

        <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
          Pass on your previous semester textbooks, calculators, and hardware lab kits directly to fellow students on campus. No shipping fees, no middlemen.
        </p>

        {/* Quick Category Tabs */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                onClick={() => onSelectCategory(cat.name)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20 font-semibold scale-105'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700/50'
                }`}
              >
                {cat.icon}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
