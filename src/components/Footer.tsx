'use client';

import React from 'react';
import { ShoppingBag, Heart, Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-800/80 bg-slate-950/60 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">
            <ShoppingBag className="w-3.5 h-3.5" />
          </div>
          <span className="font-semibold text-slate-300">Smart Campus Marketplace</span>
          <span>— Peer-to-peer exchange for BCA students</span>
        </div>

        <div className="flex items-center gap-4 text-slate-500">
          <span className="flex items-center gap-1">
            <Shield className="w-3.5 h-3.5 text-emerald-500" /> Safe On-Campus Deals
          </span>
          <span>•</span>
          <span>Built with Next.js & Supabase</span>
        </div>
      </div>
    </footer>
  );
}
