import React from 'react';
import { Heart, Play } from 'lucide-react';
import { EntertainmentItem } from '../types/vybz';
import { MediaArtwork } from './MediaArtwork';

interface ContentCardProps {
  item: EntertainmentItem;
  isFavourite: boolean;
  onSelect: (item: EntertainmentItem) => void;
  onToggleFavourite: (item: EntertainmentItem) => void;
  onQuickPlay?: (trackId: string) => void;
  compact?: boolean;
}

export const ContentCard: React.FC<ContentCardProps> = ({
  item,
  isFavourite,
  onSelect,
  onToggleFavourite,
  onQuickPlay,
  compact = false,
}) => {
  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-[#12121b] border border-white/[0.07] transition-all duration-200 hover:-translate-y-1 hover:border-[#8b5cf6]/40 hover:bg-[#161622] cursor-pointer"
      onClick={() => onSelect(item)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Open ${item.title}`}
    >
      <div className={`relative w-full overflow-hidden ${compact ? 'aspect-[16/10]' : 'aspect-[16/10]'}`}>
        <MediaArtwork
          variant={item.artwork}
          accentFrom={item.accentFrom}
          accentTo={item.accentTo}
          alt={item.title}
          className="h-full w-full transition-transform duration-300 group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12121b] via-transparent to-transparent opacity-70" />

        {/* Subtle favourite toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavourite(item);
          }}
          aria-label={isFavourite ? `Remove ${item.title} from favourites` : `Save ${item.title} to favourites`}
          className={`absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
            isFavourite
              ? 'bg-[#7c3aed] border-[#a78bfa] text-white'
              : 'vybz-glass border-white/15 text-zinc-200 hover:bg-[#7c3aed]/80 hover:border-[#a78bfa]'
          }`}
        >
          <Heart className={`h-4 w-4 ${isFavourite ? 'fill-current' : ''}`} aria-hidden="true" />
        </button>

        {item.linkedTrackId && onQuickPlay && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickPlay(item.linkedTrackId!);
            }}
            aria-label={`Play preview for ${item.title}`}
            className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#07070c] shadow-lg transition-transform duration-200 hover:scale-105"
          >
            <Play className="h-4 w-4 fill-current ml-0.5" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center gap-2 text-xs text-zinc-400">
          <span className="font-medium text-[#c4b5fd]">{item.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{item.durationOrRead}</span>
        </div>

        <h3 className="font-display text-lg font-semibold leading-snug text-white group-hover:text-[#ddd6fe] transition-colors">
          {item.title}
        </h3>

        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-zinc-400">
          {item.subtitle}
        </p>

        <div className="mt-auto pt-4 flex items-center justify-between text-xs text-zinc-500">
          <span>{item.meta}</span>
          <span className="text-zinc-300 group-hover:text-[#a78bfa] transition-colors">
            Explore
          </span>
        </div>
      </div>
    </article>
  );
};
