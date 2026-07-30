'use client';

import React from 'react';
import Image from 'next/image';
import { Listing } from '@/types/listing';
import { BookOpen, Cpu, Wrench, Calendar, User, ArrowUpRight } from 'lucide-react';

interface ListingCardProps {
  listing: Listing;
  onSelect: (listing: Listing) => void;
}

export default function ListingCard({ listing, onSelect }: ListingCardProps) {
  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'Books':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-0.5 rounded-full">
            <BookOpen className="w-3 h-3" /> Books
          </span>
        );
      case 'Electronics':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2.5 py-0.5 rounded-full">
            <Cpu className="w-3 h-3" /> Electronics
          </span>
        );
      case 'Lab Equipment':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-0.5 rounded-full">
            <Wrench className="w-3 h-3" /> Lab Equipment
          </span>
        );
      default:
        return null;
    }
  };

  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
    } catch {
      return 'Recently';
    }
  };

  return (
    <div
      onClick={() => onSelect(listing)}
      className="glass-card glass-card-hover rounded-2xl overflow-hidden cursor-pointer group flex flex-col h-full"
    >
      {/* Image / Fallback Container */}
      <div className="relative w-full h-48 bg-slate-800 overflow-hidden">
        {listing.image_url ? (
          <Image
            src={listing.image_url}
            alt={listing.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 text-slate-500 p-4 text-center">
            {listing.category === 'Books' && <BookOpen className="w-12 h-12 text-slate-600 mb-2" />}
            {listing.category === 'Electronics' && <Cpu className="w-12 h-12 text-slate-600 mb-2" />}
            {listing.category === 'Lab Equipment' && <Wrench className="w-12 h-12 text-slate-600 mb-2" />}
            <span className="text-xs text-slate-400">Campus Listing</span>
          </div>
        )}

        <div className="absolute top-3 left-3">{getCategoryBadge(listing.category)}</div>

        <div className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-xl text-emerald-400 font-extrabold text-sm border border-emerald-500/30">
          ₹{listing.price.toLocaleString('en-IN')}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <h3 className="font-semibold text-base text-slate-100 group-hover:text-emerald-400 transition-colors line-clamp-1">
            {listing.title}
          </h3>
          <p className="text-xs text-slate-400 line-clamp-2 mt-1 leading-relaxed">
            {listing.description}
          </p>
        </div>

        {/* Card Footer Info */}
        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-emerald-400" />
            <span className="truncate max-w-[120px] font-medium text-slate-300">
              {listing.seller_name || listing.seller_roll || 'BCA Peer'}
            </span>
          </div>

          <div className="flex items-center gap-1 text-slate-500">
            <Calendar className="w-3.5 h-3.5" />
            <span>{formatDate(listing.created_at)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
