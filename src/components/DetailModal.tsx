import React, { useEffect } from 'react';
import { Copy, Gamepad2, Heart, Play, X } from 'lucide-react';
import {
  EntertainmentItem,
  MemeItem,
  MiniGameId,
  TrendingStory,
} from '../types/vybz';
import { MediaArtwork } from './MediaArtwork';

export type ModalContent =
  | { kind: 'discover'; item: EntertainmentItem }
  | { kind: 'trending'; story: TrendingStory }
  | { kind: 'meme'; meme: MemeItem };

interface DetailModalProps {
  content: ModalContent | null;
  isFavourite: boolean;
  onClose: () => void;
  onToggleFavourite: (content: ModalContent) => void;
  onPlayTrack: (trackId: string) => void;
  onOpenGame: (gameId: MiniGameId) => void;
  onCopyText: (text: string) => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({
  content,
  isFavourite,
  onClose,
  onToggleFavourite,
  onPlayTrack,
  onOpenGame,
  onCopyText,
}) => {
  useEffect(() => {
    if (!content) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [content, onClose]);

  if (!content) return null;

  const title =
    content.kind === 'discover'
      ? content.item.title
      : content.kind === 'trending'
        ? content.story.title
        : content.meme.title;

  const artwork =
    content.kind === 'discover'
      ? content.item.artwork
      : content.kind === 'trending'
        ? content.story.artwork
        : content.meme.artwork;

  const accentFrom =
    content.kind === 'discover'
      ? content.item.accentFrom
      : content.kind === 'trending'
        ? content.story.accentFrom
        : content.meme.accentFrom;

  const accentTo =
    content.kind === 'discover'
      ? content.item.accentTo
      : content.kind === 'trending'
        ? content.story.accentTo
        : content.meme.accentTo;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="vybz-modal-title"
    >
      <div
        className="animate-vybz-modal relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/12 bg-[#11111a] shadow-2xl shadow-black/70"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <MediaArtwork
            variant={artwork}
            accentFrom={accentFrom}
            accentTo={accentTo}
            alt={title}
            className="h-full w-full"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11111a] via-[#11111a]/30 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="vybz-glass absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-zinc-200 hover:bg-white/15 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 -mt-8 relative">
          {content.kind === 'discover' && (
            <>
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                <span className="font-medium text-[#c4b5fd]">{content.item.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{content.item.meta}</span>
                <span aria-hidden="true">·</span>
                <span>{content.item.durationOrRead}</span>
              </div>
              <h2 id="vybz-modal-title" className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                {content.item.title}
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-300">
                {content.item.description}
              </p>
              <div className="mt-6 space-y-2 border-t border-white/[0.08] pt-5">
                <p className="text-xs font-medium text-zinc-400">Highlights</p>
                <ul className="space-y-2 text-sm text-zinc-300">
                  {content.item.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8b5cf6]" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {content.kind === 'trending' && (
            <>
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                <span className="font-medium text-[#c4b5fd]">{content.story.topic}</span>
                <span aria-hidden="true">·</span>
                <span>{content.story.editionLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{content.story.readTime}</span>
              </div>
              <h2 id="vybz-modal-title" className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                {content.story.title}
              </h2>
              <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-zinc-300">
                {content.story.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </>
          )}

          {content.kind === 'meme' && (
            <>
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                <span className="font-medium text-[#c4b5fd]">{content.meme.category}</span>
                <span aria-hidden="true">·</span>
                <span>{content.meme.caption}</span>
              </div>
              <h2 id="vybz-modal-title" className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                {content.meme.title}
              </h2>
              <div className="mt-5 rounded-xl bg-[#181826] border border-white/[0.08] p-5">
                <p className="text-base text-zinc-300">{content.meme.setup}</p>
                <p className="mt-3 font-display text-xl font-semibold text-white">
                  {content.meme.punchline}
                </p>
              </div>
            </>
          )}

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onToggleFavourite(content)}
              className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                isFavourite
                  ? 'bg-[#7c3aed] text-white hover:bg-[#6d28d9]'
                  : 'bg-[#1b1b29] text-white border border-white/12 hover:border-[#8b5cf6]/60'
              }`}
            >
              <Heart className={`h-4 w-4 ${isFavourite ? 'fill-current' : ''}`} />
              <span>{isFavourite ? 'Saved to Favourites' : 'Save to Favourites'}</span>
            </button>

            {content.kind === 'discover' && content.item.linkedTrackId && (
              <button
                type="button"
                onClick={() => {
                  onPlayTrack(content.item.linkedTrackId!);
                  onClose();
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#07070c] hover:bg-zinc-200 transition-colors cursor-pointer"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Play Audio Preview</span>
              </button>
            )}

            {content.kind === 'discover' && content.item.linkedGameId && (
              <button
                type="button"
                onClick={() => {
                  onOpenGame(content.item.linkedGameId!);
                  onClose();
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#2563eb] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95 transition-opacity cursor-pointer"
              >
                <Gamepad2 className="h-4 w-4" />
                <span>Play Mini Game</span>
              </button>
            )}

            {content.kind === 'meme' && (
              <button
                type="button"
                onClick={() => onCopyText(`${content.meme.setup} ${content.meme.punchline}`)}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#07070c] hover:bg-zinc-200 transition-colors cursor-pointer"
              >
                <Copy className="h-4 w-4" />
                <span>Copy Joke</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
