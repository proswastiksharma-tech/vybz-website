import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AudioDock } from './components/AudioDock';
import { DetailModal, ModalContent } from './components/DetailModal';
import { DiscoverView } from './components/DiscoverView';
import { FavouritesView } from './components/FavouritesView';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { MemeZoneView } from './components/MemeZoneView';
import { MiniGamesView } from './components/MiniGamesView';
import { MusicZoneView } from './components/MusicZoneView';
import { Navbar } from './components/Navbar';
import { Toast } from './components/Toast';
import { TrendingView } from './components/TrendingView';
import {
  ENTERTAINMENT_ITEMS,
  MEME_ITEMS,
  TRACKS,
  TRENDING_STORIES,
} from './data/catalog';
import {
  EntertainmentItem,
  GameScores,
  MemeItem,
  MiniGameId,
  SavedFavourite,
  SectionId,
  Track,
  TrendingStory,
} from './types/vybz';
import { audioEngine } from './utils/audioEngine';
import {
  loadFavourites,
  loadGameScores,
  loadSfxEnabled,
  saveFavourites,
  saveGameScores,
  saveSfxEnabled,
} from './utils/storage';

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#07070c] px-6 text-center text-white">
          <h1 className="font-display text-3xl font-bold">Something went wrong</h1>
          <p className="mt-3 max-w-md text-sm text-zinc-400">
            VYBZ ran into an unexpected display error. Reload to return to the homepage.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#2563eb] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
          >
            Reload VYBZ
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export function AppContent() {
  const [section, setSection] = useState<SectionId>('home');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGame, setActiveGame] = useState<MiniGameId>('tictactoe');
  const [modalContent, setModalContent] = useState<ModalContent | null>(null);

  const [favourites, setFavourites] = useState<SavedFavourite[]>(() => loadFavourites());
  const [scores, setScores] = useState<GameScores>(() => loadGameScores());
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(() => loadSfxEnabled());

  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progressSec, setProgressSec] = useState(0);
  const [volume, setVolume] = useState(0.6);

  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);
  const currentTrackRef = useRef<Track | null>(null);

  useEffect(() => {
    currentTrackRef.current = currentTrack;
  }, [currentTrack]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastMsg(null), 2400);
  }, []);

  // Wire audio engine callbacks once
  useEffect(() => {
    audioEngine.setCallbacks(
      (sec) => setProgressSec(sec),
      () => {
        const active = currentTrackRef.current;
        if (!active) {
          setIsPlaying(false);
          return;
        }
        const idx = TRACKS.findIndex((t) => t.id === active.id);
        const next = TRACKS[(idx + 1) % TRACKS.length];
        setCurrentTrack(next);
        setProgressSec(0);
        setIsPlaying(true);
        audioEngine.play(next, 0);
      }
    );
    return () => {
      audioEngine.stop();
    };
  }, []);

  // Persist favourites, scores, and SFX toggle
  useEffect(() => {
    saveFavourites(favourites);
  }, [favourites]);

  useEffect(() => {
    saveGameScores(scores);
  }, [scores]);

  useEffect(() => {
    saveSfxEnabled(sfxEnabled);
  }, [sfxEnabled]);

  const favouriteIds = useMemo(() => new Set(favourites.map((f) => f.id)), [favourites]);

  const navigate = useCallback((next: SectionId) => {
    setSection((prev) => {
      if (prev === next) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return prev;
      }
      setIsTransitioning(true);
      window.setTimeout(() => setIsTransitioning(false), 160);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return next;
    });
  }, []);

  const toggleFavouriteEntry = useCallback(
    (entry: SavedFavourite) => {
      setFavourites((prev) => {
        const exists = prev.some((f) => f.id === entry.id);
        if (exists) {
          showToast(`Removed “${entry.title}” from Favourites`);
          return prev.filter((f) => f.id !== entry.id);
        }
        showToast(`Saved “${entry.title}” to Favourites`);
        return [entry, ...prev];
      });
    },
    [showToast]
  );

  const toggleDiscoverFav = useCallback(
    (item: EntertainmentItem) => {
      toggleFavouriteEntry({
        id: item.id,
        kind: 'discover',
        title: item.title,
        subtitle: item.subtitle,
        categoryLabel: item.categoryLabel,
        artwork: item.artwork,
        accentFrom: item.accentFrom,
        accentTo: item.accentTo,
        savedAt: Date.now(),
      });
    },
    [toggleFavouriteEntry]
  );

  const toggleTrackFav = useCallback(
    (track: Track) => {
      toggleFavouriteEntry({
        id: track.id,
        kind: 'music',
        title: track.title,
        subtitle: `${track.mood} · ${track.bpm} BPM`,
        categoryLabel: 'Music Demo',
        artwork: track.artwork,
        accentFrom: track.accentFrom,
        accentTo: track.accentTo,
        savedAt: Date.now(),
      });
    },
    [toggleFavouriteEntry]
  );

  const toggleMemeFav = useCallback(
    (meme: MemeItem) => {
      toggleFavouriteEntry({
        id: meme.id,
        kind: 'meme',
        title: meme.title,
        subtitle: meme.punchline,
        categoryLabel: meme.category,
        artwork: meme.artwork,
        accentFrom: meme.accentFrom,
        accentTo: meme.accentTo,
        savedAt: Date.now(),
      });
    },
    [toggleFavouriteEntry]
  );

  const toggleTrendingFav = useCallback(
    (story: TrendingStory) => {
      toggleFavouriteEntry({
        id: story.id,
        kind: 'trending',
        title: story.title,
        subtitle: story.summary,
        categoryLabel: `${story.topic} · Sample`,
        artwork: story.artwork,
        accentFrom: story.accentFrom,
        accentTo: story.accentTo,
        savedAt: Date.now(),
      });
    },
    [toggleFavouriteEntry]
  );

  const handlePlayTrack = useCallback((track: Track) => {
    setCurrentTrack(track);
    setProgressSec(0);
    setIsPlaying(true);
    audioEngine.setVolume(volume);
    audioEngine.play(track, 0);
  }, [volume]);

  const handlePlayTrackById = useCallback(
    (trackId: string) => {
      const found = TRACKS.find((t) => t.id === trackId);
      if (found) handlePlayTrack(found);
    },
    [handlePlayTrack]
  );

  const handleTogglePlayPause = useCallback(() => {
    if (!currentTrack) return;
    if (isPlaying) {
      audioEngine.pause();
      setIsPlaying(false);
    } else {
      audioEngine.play(currentTrack, progressSec);
      setIsPlaying(true);
    }
  }, [currentTrack, isPlaying, progressSec]);

  const handlePrevTrack = useCallback(() => {
    if (!currentTrack) return;
    const idx = TRACKS.findIndex((t) => t.id === currentTrack.id);
    const prev = TRACKS[(idx - 1 + TRACKS.length) % TRACKS.length];
    handlePlayTrack(prev);
  }, [currentTrack, handlePlayTrack]);

  const handleNextTrack = useCallback(() => {
    if (!currentTrack) return;
    const idx = TRACKS.findIndex((t) => t.id === currentTrack.id);
    const next = TRACKS[(idx + 1) % TRACKS.length];
    handlePlayTrack(next);
  }, [currentTrack, handlePlayTrack]);

  const handleSeek = useCallback((sec: number) => {
    setProgressSec(sec);
    audioEngine.seek(sec);
  }, []);

  const handleVolumeChange = useCallback((val: number) => {
    setVolume(val);
    audioEngine.setVolume(val);
  }, []);

  const handleCloseDock = useCallback(() => {
    audioEngine.stop();
    setIsPlaying(false);
    setCurrentTrack(null);
    setProgressSec(0);
  }, []);

  const handleOpenGame = useCallback(
    (gameId: MiniGameId) => {
      setActiveGame(gameId);
      navigate('games');
    },
    [navigate]
  );

  const handleCopyJoke = useCallback(
    (text: string) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => showToast('Joke copied to clipboard'))
          .catch(() => showToast('Ready to share — select and copy text'));
      } else {
        showToast('Ready to share — select and copy text');
      }
    },
    [showToast]
  );

  const handleOpenFavourite = useCallback(
    (fav: SavedFavourite) => {
      if (fav.kind === 'music') {
        handlePlayTrackById(fav.id);
        return;
      }
      if (fav.kind === 'discover') {
        const item = ENTERTAINMENT_ITEMS.find((i) => i.id === fav.id);
        if (item) setModalContent({ kind: 'discover', item });
        return;
      }
      if (fav.kind === 'meme') {
        const meme = MEME_ITEMS.find((m) => m.id === fav.id);
        if (meme) setModalContent({ kind: 'meme', meme });
        return;
      }
      if (fav.kind === 'trending') {
        const story = TRENDING_STORIES.find((s) => s.id === fav.id);
        if (story) setModalContent({ kind: 'trending', story });
      }
    },
    [handlePlayTrackById]
  );

  const modalFavId =
    modalContent?.kind === 'discover'
      ? modalContent.item.id
      : modalContent?.kind === 'trending'
        ? modalContent.story.id
        : modalContent?.kind === 'meme'
          ? modalContent.meme.id
          : '';

  return (
    <div className="flex min-h-screen flex-col bg-[#07070c] text-[#f4f4f8]">
      <Navbar
        activeSection={section}
        favouritesCount={favourites.length}
        onNavigate={navigate}
      />

      <main className={`flex-1 ${currentTrack ? 'pb-24' : ''}`}>
        {isTransitioning ? (
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8" aria-label="Loading view">
            <div className="space-y-6">
              <div className="h-10 w-64 rounded-xl bg-white/[0.06] animate-vybz-shimmer" />
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="h-72 rounded-2xl bg-white/[0.04] animate-vybz-shimmer" />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <>
            {section === 'home' && (
              <HomeView
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onSearchSubmit={() => navigate('discover')}
                favouriteIds={favouriteIds}
                onNavigate={navigate}
                onSelectDiscover={(item) => setModalContent({ kind: 'discover', item })}
                onToggleDiscoverFav={toggleDiscoverFav}
                onSelectTrending={(story) => setModalContent({ kind: 'trending', story })}
                onPlayTrack={handlePlayTrackById}
                onOpenGame={handleOpenGame}
              />
            )}

            {section === 'discover' && (
              <DiscoverView
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                favouriteIds={favouriteIds}
                onSelectItem={(item) => setModalContent({ kind: 'discover', item })}
                onToggleFavourite={toggleDiscoverFav}
                onPlayTrack={handlePlayTrackById}
              />
            )}

            {section === 'games' && (
              <MiniGamesView
                activeGame={activeGame}
                onSelectGame={setActiveGame}
                scores={scores}
                sfxEnabled={sfxEnabled}
                onToggleSfx={() => setSfxEnabled((prev) => !prev)}
                onUpdateScores={setScores}
              />
            )}

            {section === 'memes' && (
              <MemeZoneView
                favouriteIds={favouriteIds}
                onSelectMeme={(meme) => setModalContent({ kind: 'meme', meme })}
                onToggleFavourite={toggleMemeFav}
                onCopyJoke={handleCopyJoke}
              />
            )}

            {section === 'music' && (
              <MusicZoneView
                currentTrackId={currentTrack?.id ?? null}
                isPlaying={isPlaying}
                favouriteIds={favouriteIds}
                onPlayTrack={handlePlayTrack}
                onTogglePlayPause={handleTogglePlayPause}
                onToggleFavourite={toggleTrackFav}
              />
            )}

            {section === 'trending' && (
              <TrendingView
                favouriteIds={favouriteIds}
                onSelectStory={(story) => setModalContent({ kind: 'trending', story })}
                onToggleFavourite={toggleTrendingFav}
              />
            )}

            {section === 'favourites' && (
              <FavouritesView
                favourites={favourites}
                onRemove={(id) => {
                  setFavourites((prev) => prev.filter((f) => f.id !== id));
                  showToast('Removed from Favourites');
                }}
                onClearAll={() => {
                  setFavourites([]);
                  showToast('Cleared all saved favourites');
                }}
                onOpenFavourite={handleOpenFavourite}
                onNavigate={navigate}
              />
            )}
          </>
        )}
      </main>

      <Footer onNavigate={navigate} />

      <AudioDock
        track={currentTrack}
        isPlaying={isPlaying}
        progressSec={progressSec}
        volume={volume}
        onTogglePlay={handleTogglePlayPause}
        onPrev={handlePrevTrack}
        onNext={handleNextTrack}
        onSeek={handleSeek}
        onVolumeChange={handleVolumeChange}
        onClose={handleCloseDock}
      />

      <DetailModal
        content={modalContent}
        isFavourite={favouriteIds.has(modalFavId)}
        onClose={() => setModalContent(null)}
        onToggleFavourite={(content) => {
          if (content.kind === 'discover') toggleDiscoverFav(content.item);
          else if (content.kind === 'trending') toggleTrendingFav(content.story);
          else if (content.kind === 'meme') toggleMemeFav(content.meme);
        }}
        onPlayTrack={handlePlayTrackById}
        onOpenGame={handleOpenGame}
        onCopyText={handleCopyJoke}
      />

      <Toast message={toastMsg} />
    </div>
  );
}

export default function App() {
  return (
    <AppErrorBoundary>
      <AppContent />
    </AppErrorBoundary>
  );
}
