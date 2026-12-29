import React from 'react';
import {
  ArrowRight,
  Gamepad2,
  Heart,
  Headphones,
  Play,
  Search,
  Smile,
} from 'lucide-react';
import {
  ENTERTAINMENT_ITEMS,
  TRACKS,
  TRENDING_STORIES,
} from '../data/catalog';
import {
  EntertainmentItem,
  MiniGameId,
  SectionId,
  TrendingStory,
} from '../types/vybz';
import { ContentCard } from './ContentCard';
import { MediaArtwork } from './MediaArtwork';

interface HomeViewProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  onSearchSubmit: () => void;
  favouriteIds: Set<string>;
  onNavigate: (section: SectionId) => void;
  onSelectDiscover: (item: EntertainmentItem) => void;
  onToggleDiscoverFav: (item: EntertainmentItem) => void;
  onSelectTrending: (story: TrendingStory) => void;
  onPlayTrack: (trackId: string) => void;
  onOpenGame: (gameId: MiniGameId) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  favouriteIds,
  onNavigate,
  onSelectDiscover,
  onToggleDiscoverFav,
  onSelectTrending,
  onPlayTrack,
  onOpenGame,
}) => {
  const featured = ENTERTAINMENT_ITEMS.filter((i) => i.isFeatured);
  const recentlyAdded = ENTERTAINMENT_ITEMS.filter((i) => i.isRecentlyAdded).slice(0, 4);
  const dailyPick = ENTERTAINMENT_ITEMS.find((i) => i.isDailyPick) ?? ENTERTAINMENT_ITEMS[0];
  const trendingPreview = TRENDING_STORIES.slice(0, 3);
  const featuredTracks = TRACKS.slice(0, 3);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <div className="animate-vybz-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="vybz-hero-aura pointer-events-none absolute inset-0" />
        <div className="vybz-grid-overlay pointer-events-none absolute inset-0" />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#a78bfa]">
                Your world. Your entertainment.
              </p>
              <h1
                className="mt-4 font-display font-extrabold tracking-tight text-white leading-[1.04]"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)' }}
              >
                Film, music, comedy, and quick games in one place.
              </h1>
              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-zinc-400">
                Explore curated entertainment spotlights, play original browser-synthesized tracks, laugh through fresh meme cards, and jump straight into four playable mini-games—no account required.
              </p>

              {/* Global Search Bar inside hero */}
              <form
                onSubmit={handleFormSubmit}
                className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
              >
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search movies, music, memes, facts..."
                    aria-label="Search VYBZ catalog"
                    className="w-full rounded-xl border border-white/12 bg-[#12121d]/90 py-3 pl-11 pr-4 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#8b5cf6] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#2563eb] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#7c3aed]/25 transition-all hover:opacity-95 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>

              <div className="mt-7 flex flex-wrap items-center gap-5 text-sm">
                <button
                  type="button"
                  onClick={() => onNavigate('games')}
                  className="inline-flex items-center gap-2 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  <Gamepad2 className="h-4 w-4 text-[#a78bfa]" aria-hidden="true" />
                  <span>Play Mini Games</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('music')}
                  className="inline-flex items-center gap-2 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  <Headphones className="h-4 w-4 text-[#60a5fa]" aria-hidden="true" />
                  <span>Listen in Music Zone</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('memes')}
                  className="inline-flex items-center gap-2 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  <Smile className="h-4 w-4 text-[#a78bfa]" aria-hidden="true" />
                  <span>Open Meme Zone</span>
                </button>
              </div>
            </div>

            {/* Hero focal visual card */}
            <div className="lg:col-span-5">
              <div
                role="button"
                tabIndex={0}
                onClick={() => onSelectDiscover(dailyPick)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectDiscover(dailyPick);
                  }
                }}
                className="group relative overflow-hidden rounded-3xl border border-white/12 bg-[#11111a] shadow-2xl shadow-black/60 transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <MediaArtwork
                    variant={dailyPick.artwork}
                    accentFrom={dailyPick.accentFrom}
                    accentTo={dailyPick.accentTo}
                    alt={dailyPick.title}
                    className="h-full w-full transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <span className="font-medium text-[#c4b5fd]">Daily Featured Pick</span>
                    <span aria-hidden="true">·</span>
                    <span>{dailyPick.categoryLabel}</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-bold text-white">
                    {dailyPick.title}
                  </h2>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                    {dailyPick.subtitle}
                  </p>
                  <div className="mt-5 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (dailyPick.linkedTrackId) onPlayTrack(dailyPick.linkedTrackId);
                        else onSelectDiscover(dailyPick);
                      }}
                      className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-[#07070c] hover:bg-zinc-200 transition-colors cursor-pointer"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>Play Companion Demo</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleDiscoverFav(dailyPick);
                      }}
                      aria-label="Save daily pick to favourites"
                      className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                        favouriteIds.has(dailyPick.id)
                          ? 'bg-[#7c3aed] border-[#a78bfa] text-white'
                          : 'border-white/12 bg-white/5 text-zinc-200 hover:border-[#8b5cf6]'
                      }`}
                    >
                      <Heart
                        className={`h-4 w-4 ${favouriteIds.has(dailyPick.id) ? 'fill-current' : ''}`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Entertainment Bento Showcase */}
      <section className="mx-auto max-w-7xl px-5 pt-20 sm:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Featured Entertainment
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Hand-picked highlights across cinema, original music, and arcade play.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('discover')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#c4b5fd] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Browse all Discover</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {featured.map((item) => (
            <ContentCard
              key={item.id}
              item={item}
              isFavourite={favouriteIds.has(item.id)}
              onSelect={onSelectDiscover}
              onToggleFavourite={onToggleDiscoverFav}
              onQuickPlay={onPlayTrack}
            />
          ))}
        </div>
      </section>

      {/* Trending Stories Strip (Clearly Labeled Sample Content) */}
      <section className="mx-auto max-w-7xl px-5 pt-20 sm:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Trending Now
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Sample editorial stories exploring film, sound, games, and internet culture.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('trending')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#c4b5fd] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>View Trending</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {trendingPreview.map((story, idx) => (
            <article
              key={story.id}
              role="button"
              tabIndex={0}
              onClick={() => onSelectTrending(story)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectTrending(story);
                }
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-[#12121b] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#3b82f6]/40 hover:bg-[#161622] cursor-pointer"
            >
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <span className="font-mono tabular-nums text-[#a78bfa]">0{idx + 1}.</span>
                <span>{story.topic}</span>
                <span aria-hidden="true">·</span>
                <span>{story.editionLabel}</span>
              </div>
              <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-white group-hover:text-[#ddd6fe] transition-colors">
                {story.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 line-clamp-3">
                {story.summary}
              </p>
              <div className="mt-auto pt-5 flex items-center justify-between text-xs text-zinc-500">
                <span>{story.readTime}</span>
                <span className="text-zinc-300 group-hover:text-[#60a5fa] transition-colors">
                  Read story
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Daily Featured Pick + Glassmorphic Spotlight */}
      <section className="mx-auto max-w-7xl px-5 pt-20 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#10101a] p-6 sm:p-10 lg:p-12">
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-30 blur-3xl"
            style={{ background: 'linear-gradient(135deg, #7c3aed, #2563eb)' }}
          />
          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/10">
                <MediaArtwork
                  variant="controller-prism"
                  accentFrom="#7c3aed"
                  accentTo="#3b82f6"
                  alt="VYBZ Mini Games Arcade"
                  className="aspect-[16/10] w-full"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#a78bfa]">
                Instant Play Arcade · No Downloads
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                Take a five-minute break in the Mini Games zone.
              </h2>
              <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-zinc-400">
                Challenge a smart bot in Tic Tac Toe, chase a win streak in Rock Paper Scissors, match neon icons on a 16-card board, or dial in the secret number.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenGame('tictactoe')}
                  className="rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#2563eb] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95 transition-opacity cursor-pointer"
                >
                  Play Tic Tac Toe
                </button>
                <button
                  type="button"
                  onClick={() => onOpenGame('memory')}
                  className="rounded-xl border border-white/12 bg-white/5 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Memory Match
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('games')}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  <span>All 4 games</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recently Added */}
      <section className="mx-auto max-w-7xl px-5 pt-20 sm:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Recently Added
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Fresh sample picks across film, comedy, audio, and curiosity reads.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('discover')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#c4b5fd] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>See full catalog</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {recentlyAdded.map((item) => (
            <ContentCard
              key={item.id}
              item={item}
              isFavourite={favouriteIds.has(item.id)}
              onSelect={onSelectDiscover}
              onToggleFavourite={onToggleDiscoverFav}
              onQuickPlay={onPlayTrack}
              compact
            />
          ))}
        </div>
      </section>

      {/* Music Zone Quick Preview */}
      <section className="mx-auto max-w-7xl px-5 pt-20 sm:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Original Demo Audio
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Press play on any synthesized track—100% original and generated live in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('music')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#c4b5fd] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Open Music Zone</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {featuredTracks.map((track) => (
            <button
              key={track.id}
              type="button"
              onClick={() => onPlayTrack(track.id)}
              className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-[#12121b] p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8b5cf6]/45 hover:bg-[#171724] cursor-pointer"
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                <MediaArtwork
                  variant={track.artwork}
                  accentFrom={track.accentFrom}
                  accentTo={track.accentTo}
                  alt={track.title}
                  className="h-full w-full"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                  <Play className="h-5 w-5 fill-white text-white" />
                </div>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-base font-semibold text-white">
                  {track.title}
                </p>
                <p className="mt-0.5 truncate text-xs text-zinc-400">
                  {track.mood} · {track.bpm} BPM · {track.keyLabel}
                </p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white group-hover:bg-[#7c3aed] transition-colors">
                <Play className="h-4 w-4 fill-current ml-0.5" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
