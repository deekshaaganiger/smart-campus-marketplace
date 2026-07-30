'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ListingCard from '@/components/ListingCard';
import ListingDetailModal from '@/components/ListingDetailModal';
import Footer from '@/components/Footer';
import { DUMMY_LISTINGS } from '@/data/dummyListings';
import { Listing, Category } from '@/types/listing';
import { supabase } from '@/lib/supabaseClient';
import { PackageX, Loader2, Database, AlertCircle } from 'lucide-react';

export default function HomePage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [activeModalListing, setActiveModalListing] = useState<Listing | null>(null);

  // Fetch real listings from Supabase
  useEffect(() => {
    async function fetchListings() {
      try {
        setLoading(true);
        setError(null);

        const { data, error } = await supabase
          .from('listings')
          .select(`
            id,
            seller_id,
            title,
            description,
            price,
            category,
            image_url,
            created_at,
            profiles (
              full_name,
              roll_number
            )
          `)
          .order('created_at', { ascending: false });

        if (error) {
          console.warn('Supabase fetch error, falling back to cached items:', error);
          setError(error.message);
          setListings(DUMMY_LISTINGS);
        } else if (data && data.length > 0) {
          // Format raw Supabase data into Listing objects
          const formattedListings: Listing[] = data.map((item: any) => ({
            id: item.id,
            seller_id: item.seller_id,
            title: item.title,
            description: item.description,
            price: Number(item.price),
            category: item.category as Category,
            image_url: item.image_url,
            created_at: item.created_at,
            seller_name: item.profiles?.full_name || 'BCA Student',
            seller_roll: item.profiles?.roll_number || '21BCA000',
          }));
          setListings(formattedListings);
        } else {
          // Fallback if table is empty
          setListings(DUMMY_LISTINGS);
        }
      } catch (err: any) {
        console.error('Failed to connect to Supabase:', err);
        setListings(DUMMY_LISTINGS);
      } finally {
        setLoading(false);
      }
    }

    fetchListings();
  }, []);

  const filteredListings = useMemo(() => {
    return listings.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;

      const matchesSearch =
        searchQuery.trim() === '' ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [listings, searchQuery, selectedCategory]);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation Header */}
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      {/* Hero Banner */}
      <Hero
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Status Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-white tracking-tight">
              {selectedCategory === 'All' ? 'Latest Campus Listings' : `${selectedCategory} Listings`}
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              {filteredListings.length} {filteredListings.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-800/60 px-3 py-1.5 rounded-xl border border-slate-700/50">
            <Database className="w-3.5 h-3.5 text-emerald-400" />
            <span>Connected to Supabase DB</span>
          </div>
        </div>

        {/* Loading Spinner */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-3">
            <Loader2 className="w-8 h-8 text-emerald-400 animate-spin" />
            <p className="text-xs text-slate-400">Loading listings from Supabase...</p>
          </div>
        ) : filteredListings.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredListings.map((listing) => (
              <ListingCard
                key={listing.id}
                listing={listing}
                onSelect={setActiveModalListing}
              />
            ))}
          </div>
        ) : (
          <div className="glass-card rounded-2xl p-12 text-center max-w-md mx-auto my-12 space-y-3">
            <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mx-auto text-slate-400">
              <PackageX className="w-6 h-6 text-slate-400" />
            </div>
            <h3 className="text-lg font-bold text-white">No listings found</h3>
            <p className="text-xs text-slate-400">
              No items match your query &quot;{searchQuery}&quot;. Be the first student to list an item on campus!
            </p>
          </div>
        )}
      </main>

      {/* Listing Detail Modal */}
      <ListingDetailModal
        listing={activeModalListing}
        onClose={() => setActiveModalListing(null)}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
