import React, { useMemo, useState } from 'react';
import { Copy, Heart, Search, X } from 'lucide-react';
import { MEME_ITEMS } from '../data/catalog';
import { MemeCategory, MemeItem } from '../types/vybz';
import { MediaArtwork } from './MediaArtwork';

interface MemeZoneViewProps {
  favouriteIds: Set<string>;
  onSelectMeme: (meme: MemeItem) => void;
  onToggleFavourite: (meme: MemeItem) => void;
  onCopyJoke: (text: string) => void;
}

const MEME_CATEGORIES: ('All' | MemeCategory)[] = [
  'All',
  'Tech & Wi-Fi',
  'Everyday Life',
  'Gaming',
  'Movies & Music',
  'School & Work',
];

export const MemeZoneView: React.FC<MemeZoneViewProps> = ({
  favouriteIds,
  onSelectMeme,
  onToggleFavourite,
  onCopyJoke,
}) => {
  const [category, setCategory] = useState<'All' | MemeCategory>('All');
  const [query, setQuery] = useState('');

  const filteredMemes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MEME_ITEMS.filter((meme) => {
      const catOk = category === 'All' || meme.category === category;
      const qOk =
        !q ||
        meme.title.toLowerCase().includes(q) ||
        meme.setup.toLowerCase().includes(q) ||
        meme.punchline.toLowerCase().includes(q) ||
        meme.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [category, query]);

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 animate-vybz-in">
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-[#a78bfa]">Meme Zone</p>
        <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
          Clean laughs, original cards
        </h1>
        <p className="mt-3 text-base text-zinc-400">
          Lighthearted, original, age-appropriate comedy about everyday tech, gaming, movies, and late-night habits.
        </p>
      </div>

      {/* Search + Category Filters */}
      <div className="mt-8 flex flex-col gap-5">
        <div className="relative w-full max-w-md">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search memes and punchlines..."
            aria-label="Search memes"
            className="w-full rounded-xl border border-white/10 bg-[#12121b] py-2.5 pl-11 pr-10 text-sm text-white placeholder:text-zinc-500 focus:border-[#8b5cf6] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear meme search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Meme categories">
          {MEME_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`rounded-xl px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#7c3aed] to-[#2563eb] text-white'
                    : 'bg-[#12121b] text-zinc-400 border border-white/[0.07] hover:text-white hover:border-white/20'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {filteredMemes.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#12121b] px-6 py-16 text-center">
          <h2 className="font-display text-xl font-semibold text-white">No memes match that filter</h2>
          <p className="mt-2 text-sm text-zinc-400">Clear your search or choose another category to see more cards.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
            }}
            className="mt-5 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#07070c] hover:bg-zinc-200 transition-colors cursor-pointer"
          >
            Show All Memes
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredMemes.map((meme) => {
            const isFav = favouriteIds.has(meme.id);
            return (
              <article
                key={meme.id}
                onClick={() => onSelectMeme(meme)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectMeme(meme);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Open meme ${meme.title}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-[#12121b] transition-all duration-200 hover:-translate-y-1 hover:border-[#8b5cf6]/45 cursor-pointer"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <MediaArtwork
                    variant={meme.artwork}
                    accentFrom={meme.accentFrom}
                    accentTo={meme.accentTo}
                    alt={meme.title}
                    className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <span className="font-medium text-[#c4b5fd]">{meme.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{meme.caption}</span>
                  </div>
                  <h2 className="mt-2 font-display text-lg font-semibold text-white">
                    {meme.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">{meme.setup}</p>
                  <p className="mt-2 font-display text-base font-medium text-white leading-snug">
                    {meme.punchline}
                  </p>

                  <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t border-white/[0.06] text-xs">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onCopyJoke(`${meme.setup} ${meme.punchline}`);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium text-zinc-300 bg-white/5 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Joke</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavourite(meme);
                      }}
                      aria-label={isFav ? `Remove ${meme.title} from favourites` : `Save ${meme.title} to favourites`}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium transition-colors cursor-pointer ${
                        isFav
                          ? 'bg-[#7c3aed] text-white'
                          : 'bg-white/5 text-zinc-300 hover:bg-[#7c3aed]/70 hover:text-white'
                      }`}
                    >
                      <Heart className={`h-3.5 w-3.5 ${isFav ? 'fill-current' : ''}`} aria-hidden="true" />
                      <span>{isFav ? 'Saved' : 'Save'}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
