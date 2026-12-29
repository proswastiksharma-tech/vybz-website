import React, { useMemo, useState } from 'react';
import { Heart, Play, Trash2 } from 'lucide-react';
import { SavedFavourite, SectionId } from '../types/vybz';
import { MediaArtwork } from './MediaArtwork';

interface FavouritesViewProps {
  favourites: SavedFavourite[];
  onRemove: (id: string) => void;
  onClearAll: () => void;
  onOpenFavourite: (fav: SavedFavourite) => void;
  onNavigate: (section: SectionId) => void;
}

const FILTERS: { id: 'all' | SavedFavourite['kind']; label: string }[] = [
  { id: 'all', label: 'All Saved' },
  { id: 'discover', label: 'Discover' },
  { id: 'music', label: 'Music' },
  { id: 'meme', label: 'Memes' },
  { id: 'trending', label: 'Trending' },
];

export const FavouritesView: React.FC<FavouritesViewProps> = ({
  favourites,
  onRemove,
  onClearAll,
  onOpenFavourite,
  onNavigate,
}) => {
  const [filter, setFilter] = useState<'all' | SavedFavourite['kind']>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  const filtered = useMemo(() => {
    const sorted = [...favourites].sort((a, b) => b.savedAt - a.savedAt);
    if (filter === 'all') return sorted;
    return sorted.filter((f) => f.kind === filter);
  }, [favourites, filter]);

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 animate-vybz-in">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-[#a78bfa]">Favourites</p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Your saved collection
          </h1>
          <p className="mt-3 max-w-xl text-base text-zinc-400">
            Everything you save stays privately in your browser’s local storage—no account or sign-in required.
          </p>
        </div>

        {favourites.length > 0 && (
          <div className="flex items-center gap-2">
            {confirmClear ? (
              <>
                <span className="text-xs text-zinc-400">Remove all saved items?</span>
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
                    setConfirmClear(false);
                  }}
                  className="rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-500 transition-colors cursor-pointer"
                >
                  Confirm Clear
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="rounded-xl border border-white/12 bg-white/5 px-3.5 py-2 text-xs font-medium text-zinc-300 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#141420] px-4 py-2 text-sm font-medium text-zinc-300 hover:border-rose-400/50 hover:text-white transition-colors cursor-pointer"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                <span>Clear All</span>
              </button>
            )}
          </div>
        )}
      </div>

      {favourites.length > 0 && (
        <div className="mt-8 flex items-center gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Filter saved favourites">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.id)}
                className={`rounded-xl px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#7c3aed] to-[#2563eb] text-white'
                    : 'bg-[#12121b] text-zinc-400 border border-white/[0.07] hover:text-white hover:border-white/20'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      )}

      {favourites.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-white/[0.08] bg-[#12121b] px-6 py-20 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#7c3aed]/15 text-[#a78bfa]">
            <Heart className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2 className="mt-5 font-display text-2xl font-bold text-white">Nothing saved yet</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
            Tap the heart icon on any Discover spotlight, Music Zone demo track, Meme card, or Trending story to build your personal list here.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('discover')}
              className="rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#2563eb] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95 transition-opacity cursor-pointer"
            >
              Explore Discover
            </button>
            <button
              type="button"
              onClick={() => onNavigate('music')}
              className="rounded-xl border border-white/12 bg-white/5 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              Browse Music Zone
            </button>
          </div>
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#12121b] px-6 py-14 text-center">
          <p className="text-sm text-zinc-400">No saved items in this category yet.</p>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className="mt-4 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-[#07070c] hover:bg-zinc-200 transition-colors cursor-pointer"
          >
            Show All Saved
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((fav) => (
            <article
              key={fav.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-[#12121b] transition-all duration-200 hover:-translate-y-1 hover:border-[#8b5cf6]/45"
            >
              <button
                type="button"
                onClick={() => onOpenFavourite(fav)}
                className="relative aspect-[16/10] w-full overflow-hidden text-left cursor-pointer"
              >
                <MediaArtwork
                  variant={fav.artwork}
                  accentFrom={fav.accentFrom}
                  accentTo={fav.accentTo}
                  alt={fav.title}
                  className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
                />
                {fav.kind === 'music' && (
                  <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#07070c] shadow-lg">
                    <Play className="h-4 w-4 fill-current ml-0.5" />
                  </span>
                )}
              </button>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-medium text-[#c4b5fd]">{fav.categoryLabel}</p>
                <button
                  type="button"
                  onClick={() => onOpenFavourite(fav)}
                  className="mt-1.5 text-left font-display text-lg font-semibold text-white hover:text-[#ddd6fe] cursor-pointer"
                >
                  {fav.title}
                </button>
                <p className="mt-1 line-clamp-2 text-sm text-zinc-400">{fav.subtitle}</p>

                <div className="mt-auto pt-4 flex items-center justify-between border-t border-white/[0.06]">
                  <button
                    type="button"
                    onClick={() => onOpenFavourite(fav)}
                    className="text-xs font-medium text-zinc-300 hover:text-white cursor-pointer"
                  >
                    {fav.kind === 'music' ? 'Play demo' : 'Open item'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemove(fav.id)}
                    aria-label={`Remove ${fav.title} from favourites`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-rose-400 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
