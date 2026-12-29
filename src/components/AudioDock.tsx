import React from 'react';
import {
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { Track } from '../types/vybz';
import { formatTime } from '../utils/audioEngine';
import { MediaArtwork } from './MediaArtwork';

interface AudioDockProps {
  track: Track | null;
  isPlaying: boolean;
  progressSec: number;
  volume: number;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSeek: (sec: number) => void;
  onVolumeChange: (val: number) => void;
  onClose: () => void;
}

export const AudioDock: React.FC<AudioDockProps> = ({
  track,
  isPlaying,
  progressSec,
  volume,
  onTogglePlay,
  onPrev,
  onNext,
  onSeek,
  onVolumeChange,
  onClose,
}) => {
  if (!track) return null;

  const progressPct = Math.min(100, Math.max(0, (progressSec / track.durationSec) * 100));

  return (
    <aside
      aria-label="Audio Player"
      className="fixed inset-x-0 bottom-0 z-40 vybz-glass border-t border-white/12 shadow-2xl shadow-black/80"
    >
      {/* Thin clickable progress bar */}
      <div className="relative h-1 w-full bg-white/10">
        <div
          className="h-full bg-gradient-to-r from-[#8b5cf6] to-[#3b82f6] transition-all duration-150"
          style={{ width: `${progressPct}%` }}
        />
        <input
          type="range"
          min={0}
          max={track.durationSec}
          step={1}
          value={progressSec}
          onChange={(e) => onSeek(Number(e.target.value))}
          aria-label="Seek audio position"
          className="absolute inset-0 h-4 -top-1.5 w-full opacity-0 cursor-pointer"
        />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-8">
        {/* Track info */}
        <div className="flex min-w-0 items-center gap-3 flex-1">
          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg">
            <MediaArtwork
              variant={track.artwork}
              accentFrom={track.accentFrom}
              accentTo={track.accentTo}
              alt={track.title}
              className="h-full w-full"
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p className="truncate font-display text-sm font-semibold text-white">
                {track.title}
              </p>
              <span className="hidden sm:flex items-end gap-[2px] h-3 shrink-0" aria-hidden="true">
                <span className={`w-[2px] h-full rounded-full bg-[#8b5cf6] ${isPlaying ? 'eq-bar' : 'eq-bar-paused'}`} style={{ animationDelay: '0ms' }} />
                <span className={`w-[2px] h-full rounded-full bg-[#3b82f6] ${isPlaying ? 'eq-bar' : 'eq-bar-paused'}`} style={{ animationDelay: '200ms' }} />
                <span className={`w-[2px] h-full rounded-full bg-[#a78bfa] ${isPlaying ? 'eq-bar' : 'eq-bar-paused'}`} style={{ animationDelay: '360ms' }} />
              </span>
            </div>
            <p className="truncate text-xs text-zinc-400">
              {track.artist} · {track.keyLabel}
            </p>
          </div>
        </div>

        {/* Transport controls */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <span className="hidden md:inline font-mono text-xs text-zinc-400 tabular-nums">
            {formatTime(progressSec)}
          </span>
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous track"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-zinc-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <SkipBack className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause track' : 'Play track'}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#2563eb] text-white shadow-md hover:opacity-95 transition-opacity cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 fill-current" />
            ) : (
              <Play className="h-4 w-4 fill-current ml-0.5" />
            )}
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next track"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-zinc-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <SkipForward className="h-4 w-4" />
          </button>
          <span className="hidden md:inline font-mono text-xs text-zinc-500 tabular-nums">
            {formatTime(track.durationSec)}
          </span>
        </div>

        {/* Volume & close */}
        <div className="flex items-center justify-end gap-3 shrink-0">
          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => onVolumeChange(volume > 0 ? 0 : 0.6)}
              aria-label={volume > 0 ? 'Mute audio' : 'Unmute audio'}
              className="text-zinc-400 hover:text-white cursor-pointer"
            >
              {volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => onVolumeChange(Number(e.target.value))}
              aria-label="Volume"
              className="w-20 accent-[#8b5cf6] cursor-pointer"
            />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close audio player"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
