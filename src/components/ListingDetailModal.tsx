'use client';

import React from 'react';
import Image from 'next/image';
import { Listing } from '@/types/listing';
import { X, BookOpen, Cpu, Wrench, Calendar, User, ShieldCheck, MessageCircle, Tag } from 'lucide-react';

interface ModalProps {
  listing: Listing | null;
  onClose: () => void;
}

export default function ListingDetailModal({ listing, onClose }: ModalProps) {
  if (!listing) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="glass-card max-w-2xl w-full rounded-2xl overflow-hidden shadow-2xl border border-slate-700/60 relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-slate-900/80 text-slate-400 hover:text-white flex items-center justify-center border border-slate-700 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header/Image */}
        <div className="relative w-full h-64 bg-slate-800">
          {listing.image_url ? (
            <Image
              src={listing.image_url}
              alt={listing.title}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900 text-slate-500">
              {listing.category === 'Books' && <BookOpen className="w-16 h-16 text-slate-700" />}
              {listing.category === 'Electronics' && <Cpu className="w-16 h-16 text-slate-700" />}
              {listing.category === 'Lab Equipment' && <Wrench className="w-16 h-16 text-slate-700" />}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

          <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 backdrop-blur-md">
              <Tag className="w-3.5 h-3.5" />
              {listing.category}
            </span>
            <div className="text-2xl font-extrabold text-emerald-400 bg-slate-950/90 px-4 py-1.5 rounded-xl border border-emerald-500/40 shadow-lg">
              ₹{listing.price.toLocaleString('en-IN')}
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
              {listing.title}
            </h2>
            <div className="flex items-center gap-4 text-xs text-slate-400 mt-2">
              <div className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>Listed {new Date(listing.created_at).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-1 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Peer Verified</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Description</h3>
            <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-line bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
              {listing.description}
            </p>
          </div>

          {/* Seller Card */}
          <div className="bg-slate-800/60 rounded-xl p-3.5 border border-slate-700/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-sm">
                {(listing.seller_name || listing.seller_roll || 'B').charAt(0)}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{listing.seller_name || 'BCA Student'}</p>
                <p className="text-xs text-slate-400">Roll: {listing.seller_roll || '21BCA000'}</p>
              </div>
            </div>

            <button
              onClick={() => alert(`Connect with seller (${listing.seller_name || 'Student'}) on campus!`)}
              className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-3.5 py-2 rounded-xl text-xs font-semibold shadow-md transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Contact Seller</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
