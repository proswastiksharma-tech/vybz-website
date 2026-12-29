import React, { useMemo, useState } from 'react';
import { Heart, Pause, Play } from 'lucide-react';
import { PLAYLISTS, TRACKS } from '../data/catalog';
import { Track } from '../types/vybz';
import { formatTime } from '../utils/audioEngine';
import { MediaArtwork } from './MediaArtwork';

interface MusicZoneViewProps {
  currentTrackId: string | null;
  isPlaying: boolean;
  favouriteIds: Set<string>;
  onPlayTrack: (track: Track) => void;
  onTogglePlayPause: () => void;
  onToggleFavourite: (track: Track) => void;
}

export const MusicZoneView: React.FC<MusicZoneViewProps> = ({
  currentTrackId,
  isPlaying,
  favouriteIds,
  onPlayTrack,
  onTogglePlayPause,
  onToggleFavourite,
}) => {
  const [selectedPlaylistId, setSelectedPlaylistId] = useState<string>('all');

  const filteredTracks = useMemo(() => {
    if (selectedPlaylistId === 'all') return TRACKS;
    return TRACKS.filter((t) => t.playlistId === selectedPlaylistId);
  }, [selectedPlaylistId]);

  const activePlaylist = PLAYLISTS.find((p) => p.id === selectedPlaylistId);

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 animate-vybz-in">
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-[#a78bfa]">Music Zone · Original Demo Audio</p>
        <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
          Soundtracks crafted for the moment
        </h1>
        <p className="mt-3 text-base text-zinc-400">
          Every track below is an original instrumental demo synthesized live inside your browser using the Web Audio API—no copyrighted songs, no external streams needed.
        </p>
      </div>

      {/* Playlist Collections */}
      <section className="mt-10" aria-labelledby="playlists-heading">
        <div className="flex items-center justify-between">
          <h2 id="playlists-heading" className="font-display text-xl sm:text-2xl font-bold text-white">
            Playlist Collections
          </h2>
          {selectedPlaylistId !== 'all' && (
            <button
              type="button"
              onClick={() => setSelectedPlaylistId('all')}
              className="text-sm font-medium text-[#c4b5fd] hover:text-white transition-colors cursor-pointer"
            >
              Show all tracks
            </button>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PLAYLISTS.map((pl) => {
            const count = TRACKS.filter((t) => t.playlistId === pl.id).length;
            const isSelected = selectedPlaylistId === pl.id;
            const firstTrack = TRACKS.find((t) => t.playlistId === pl.id);
            return (
              <div
                key={pl.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedPlaylistId(isSelected ? 'all' : pl.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedPlaylistId(isSelected ? 'all' : pl.id);
                  }
                }}
                className={`group flex flex-col overflow-hidden rounded-2xl border p-4 transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'border-[#8b5cf6] bg-[#19192a] shadow-lg shadow-[#7c3aed]/15'
                    : 'border-white/[0.07] bg-[#12121b] hover:-translate-y-0.5 hover:border-white/20 hover:bg-[#161623]'
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                  <MediaArtwork
                    variant={pl.artwork}
                    accentFrom={pl.accentFrom}
                    accentTo={pl.accentTo}
                    alt={pl.title}
                    className="h-full w-full transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  {firstTrack && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onPlayTrack(firstTrack);
                      }}
                      aria-label={`Play ${pl.title}`}
                      className="absolute bottom-2.5 right-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#2563eb] text-white shadow-lg transition-transform hover:scale-105 cursor-pointer"
                    >
                      <Play className="h-4 w-4 fill-current ml-0.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold text-white">{pl.title}</h3>
                <p className="mt-1 text-xs text-zinc-400">
                  {pl.moodLabel} · {count} tracks
                </p>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-500">
                  {pl.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Track Discovery List */}
      <section className="mt-14" aria-labelledby="tracks-heading">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="tracks-heading" className="font-display text-xl sm:text-2xl font-bold text-white">
              {activePlaylist ? activePlaylist.title : 'All Original Demo Tracks'}
            </h2>
            <p className="text-sm text-zinc-400">
              {activePlaylist ? activePlaylist.description : 'Select any track to start playing in the bottom audio dock.'}
            </p>
          </div>
          <span className="text-xs text-zinc-500 tabular-nums">
            {filteredTracks.length} playable {filteredTracks.length === 1 ? 'track' : 'tracks'}
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {filteredTracks.map((track) => {
            const isCurrent = currentTrackId === track.id;
            const activePlaying = isCurrent && isPlaying;
            const isFav = favouriteIds.has(track.id);
            const playlistName = PLAYLISTS.find((p) => p.id === track.playlistId)?.title ?? 'Collection';

            return (
              <div
                key={track.id}
                className={`group flex items-center gap-4 rounded-2xl border p-4 transition-all duration-200 ${
                  isCurrent
                    ? 'border-[#8b5cf6]/70 bg-[#19192b]'
                    : 'border-white/[0.07] bg-[#12121b] hover:border-white/20 hover:bg-[#161623]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => (isCurrent ? onTogglePlayPause() : onPlayTrack(track))}
                  aria-label={activePlaying ? `Pause ${track.title}` : `Play ${track.title}`}
                  className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl cursor-pointer"
                >
                  <MediaArtwork
                    variant={track.artwork}
                    accentFrom={track.accentFrom}
                    accentTo={track.accentTo}
                    alt={track.title}
                    className="h-full w-full"
                  />
                  <div
                    className={`absolute inset-0 flex items-center justify-center bg-black/45 transition-opacity ${
                      isCurrent ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    {activePlaying ? (
                      <Pause className="h-5 w-5 fill-white text-white" />
                    ) : (
                      <Play className="h-5 w-5 fill-white text-white ml-0.5" />
                    )}
                  </div>
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => (isCurrent ? onTogglePlayPause() : onPlayTrack(track))}
                      className={`truncate font-display text-base font-semibold text-left cursor-pointer ${
                        isCurrent ? 'text-[#c4b5fd]' : 'text-white hover:text-[#ddd6fe]'
                      }`}
                    >
                      {track.title}
                    </button>
                    {isCurrent && (
                      <span className="flex items-end gap-[2px] h-3.5 shrink-0" aria-hidden="true">
                        <span className={`w-[3px] h-full rounded-full bg-[#8b5cf6] ${activePlaying ? 'eq-bar' : 'eq-bar-paused'}`} style={{ animationDelay: '0ms' }} />
                        <span className={`w-[3px] h-full rounded-full bg-[#60a5fa] ${activePlaying ? 'eq-bar' : 'eq-bar-paused'}`} style={{ animationDelay: '180ms' }} />
                        <span className={`w-[3px] h-full rounded-full bg-[#a78bfa] ${activePlaying ? 'eq-bar' : 'eq-bar-paused'}`} style={{ animationDelay: '320ms' }} />
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 truncate text-xs text-zinc-400">
                    {playlistName} · {track.mood} · {track.bpm} BPM
                  </p>
                  <p className="mt-1 truncate text-xs text-zinc-500">{track.description}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="hidden sm:inline font-mono text-xs text-zinc-400 tabular-nums">
                    {formatTime(track.durationSec)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleFavourite(track)}
                    aria-label={isFav ? `Remove ${track.title} from favourites` : `Save ${track.title} to favourites`}
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                      isFav
                        ? 'bg-[#7c3aed] border-[#a78bfa] text-white'
                        : 'border-white/10 bg-white/5 text-zinc-300 hover:border-[#8b5cf6]'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
