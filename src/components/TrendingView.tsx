import React, { useMemo, useState } from 'react';
import { ArrowRight, Heart } from 'lucide-react';
import { TRENDING_STORIES } from '../data/catalog';
import { TrendingStory } from '../types/vybz';
import { MediaArtwork } from './MediaArtwork';

interface TrendingViewProps {
  favouriteIds: Set<string>;
  onSelectStory: (story: TrendingStory) => void;
  onToggleFavourite: (story: TrendingStory) => void;
}

const TOPICS: ('All' | TrendingStory['topic'])[] = [
  'All',
  'Cinema',
  'Music',
  'Gaming',
  'Culture',
  'Tech',
];

export const TrendingView: React.FC<TrendingViewProps> = ({
  favouriteIds,
  onSelectStory,
  onToggleFavourite,
}) => {
  const [topic, setTopic] = useState<'All' | TrendingStory['topic']>('All');

  const lead = TRENDING_STORIES.find((s) => s.isLead) ?? TRENDING_STORIES[0];

  const stories = useMemo(() => {
    return TRENDING_STORIES.filter((story) => {
      if (topic === 'All') return story.id !== lead.id;
      return story.topic === topic;
    });
  }, [topic, lead.id]);

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 animate-vybz-in">
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-[#a78bfa]">Trending · Sample Editorial Edition</p>
        <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
          Stories shaping entertainment
        </h1>
        <p className="mt-3 text-base text-zinc-400">
          Curated sample articles exploring film, sound, games, and internet culture. All items below are clearly labeled sample content—no fabricated real-time view counts or live rankings.
        </p>
      </div>

      {/* Topic Filter Bar */}
      <div className="mt-8 flex items-center gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Trending topics">
        {TOPICS.map((t) => {
          const active = topic === t;
          return (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTopic(t)}
              className={`rounded-xl px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                active
                  ? 'bg-gradient-to-r from-[#7c3aed] to-[#2563eb] text-white'
                  : 'bg-[#12121b] text-zinc-400 border border-white/[0.07] hover:text-white hover:border-white/20'
              }`}
            >
              {t}
            </button>
          );
        })}
      </div>

      {/* Lead Story Spotlight */}
      {topic === 'All' && (
        <article
          role="button"
          tabIndex={0}
          onClick={() => onSelectStory(lead)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectStory(lead);
            }
          }}
          className="group mt-8 grid grid-cols-1 overflow-hidden rounded-3xl border border-white/10 bg-[#12121b] transition-all duration-200 hover:border-[#8b5cf6]/45 lg:grid-cols-12 cursor-pointer"
        >
          <div className="lg:col-span-7 overflow-hidden">
            <MediaArtwork
              variant={lead.artwork}
              accentFrom={lead.accentFrom}
              accentTo={lead.accentTo}
              alt={lead.title}
              className="aspect-[16/9] h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5">
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <span className="font-medium text-[#c4b5fd]">{lead.topic}</span>
              <span aria-hidden="true">·</span>
              <span>{lead.editionLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{lead.readTime}</span>
            </div>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold leading-tight text-white group-hover:text-[#ddd6fe] transition-colors">
              {lead.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-400">
              {lead.summary}
            </p>
            <div className="mt-6 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white group-hover:text-[#a78bfa] transition-colors">
                <span>Read full sample story</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavourite(lead);
                }}
                aria-label={favouriteIds.has(lead.id) ? 'Remove story from favourites' : 'Save story to favourites'}
                className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                  favouriteIds.has(lead.id)
                    ? 'bg-[#7c3aed] border-[#a78bfa] text-white'
                    : 'border-white/12 bg-white/5 text-zinc-200 hover:border-[#8b5cf6]'
                }`}
              >
                <Heart className={`h-4 w-4 ${favouriteIds.has(lead.id) ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
        </article>
      )}

      {/* Stories Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {stories.map((story) => {
          const isFav = favouriteIds.has(story.id);
          return (
            <article
              key={story.id}
              role="button"
              tabIndex={0}
              onClick={() => onSelectStory(story)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectStory(story);
                }
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-[#12121b] transition-all duration-200 hover:-translate-y-1 hover:border-[#3b82f6]/45 cursor-pointer"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <MediaArtwork
                  variant={story.artwork}
                  accentFrom={story.accentFrom}
                  accentTo={story.accentTo}
                  alt={story.title}
                  className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavourite(story);
                  }}
                  aria-label={isFav ? `Remove ${story.title} from favourites` : `Save ${story.title} to favourites`}
                  className={`absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                    isFav
                      ? 'bg-[#7c3aed] border-[#a78bfa] text-white'
                      : 'vybz-glass border-white/15 text-zinc-200 hover:bg-[#7c3aed]/80'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
                </button>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2 text-xs text-zinc-400">
                  <span className="font-medium text-[#c4b5fd]">{story.topic}</span>
                  <span aria-hidden="true">·</span>
                  <span>{story.editionLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{story.readTime}</span>
                </div>
                <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug text-white group-hover:text-[#ddd6fe] transition-colors">
                  {story.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400 line-clamp-3">
                  {story.summary}
                </p>
                <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 group-hover:text-[#60a5fa] transition-colors">
                  <span>Read article</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
