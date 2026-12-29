import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { DISCOVER_CATEGORIES, ENTERTAINMENT_ITEMS } from '../data/catalog';
import { DiscoverCategory, EntertainmentItem } from '../types/vybz';
import { ContentCard } from './ContentCard';

interface DiscoverViewProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  favouriteIds: Set<string>;
  onSelectItem: (item: EntertainmentItem) => void;
  onToggleFavourite: (item: EntertainmentItem) => void;
  onPlayTrack: (trackId: string) => void;
}

export const DiscoverView: React.FC<DiscoverViewProps> = ({
  searchQuery,
  onSearchChange,
  favouriteIds,
  onSelectItem,
  onToggleFavourite,
  onPlayTrack,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | DiscoverCategory>('all');
  const [sortBy, setSortBy] = useState<'curated' | 'alpha' | 'recent'>('curated');

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = ENTERTAINMENT_ITEMS.filter((item) => {
      const matchCat = selectedCategory === 'all' || item.category === selectedCategory;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    if (sortBy === 'alpha') {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'recent') {
      list = [...list].sort((a, b) => Number(Boolean(b.isRecentlyAdded)) - Number(Boolean(a.isRecentlyAdded)));
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 animate-vybz-in">
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-[#a78bfa]">Discover</p>
        <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
          Explore every corner of VYBZ
        </h1>
        <p className="mt-3 text-base text-zinc-400">
          Browse sample spotlights across movies, original music demos, comedy, gaming, trending topics, and quick fun facts.
        </p>
      </div>

      {/* Search + Sort Toolbar */}
      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-md">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filter by title, mood, or category..."
            aria-label="Search Discover catalog"
            className="w-full rounded-xl border border-white/10 bg-[#12121b] py-2.5 pl-11 pr-10 text-sm text-white placeholder:text-zinc-500 focus:border-[#8b5cf6] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5 text-sm">
          <SlidersHorizontal className="h-4 w-4 text-zinc-400" aria-hidden="true" />
          <label htmlFor="discover-sort" className="text-zinc-400 whitespace-nowrap">
            Sort:
          </label>
          <select
            id="discover-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'curated' | 'alpha' | 'recent')}
            className="rounded-xl border border-white/10 bg-[#12121b] px-3 py-2 text-sm text-white focus:border-[#8b5cf6] focus:outline-none cursor-pointer"
          >
            <option value="curated">Curated Order</option>
            <option value="recent">Recently Added</option>
            <option value="alpha">A to Z</option>
          </select>
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div
        className="mt-6 flex items-center gap-2 overflow-x-auto pb-2"
        role="tablist"
        aria-label="Discover Categories"
      >
        {DISCOVER_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-xl px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                active
                  ? 'bg-gradient-to-r from-[#7c3aed] to-[#2563eb] text-white shadow-md shadow-[#7c3aed]/20'
                  : 'bg-[#12121b] text-zinc-400 border border-white/[0.07] hover:text-white hover:border-white/20'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-xs text-zinc-500 tabular-nums">
        Showing {filteredItems.length} of {ENTERTAINMENT_ITEMS.length} sample items
      </p>

      {/* Grid or Empty State */}
      {filteredItems.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#12121b] px-6 py-16 text-center">
          <h2 className="font-display text-xl font-semibold text-white">No matches found</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Try a broader search term or switch back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              setSelectedCategory('all');
            }}
            className="mt-5 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#07070c] hover:bg-zinc-200 transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <ContentCard
              key={item.id}
              item={item}
              isFavourite={favouriteIds.has(item.id)}
              onSelect={onSelectItem}
              onToggleFavourite={onToggleFavourite}
              onQuickPlay={onPlayTrack}
            />
          ))}
        </div>
      )}
    </div>
  );
};
