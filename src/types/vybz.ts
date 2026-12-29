export type SectionId =
  | 'home'
  | 'discover'
  | 'games'
  | 'memes'
  | 'music'
  | 'trending'
  | 'favourites';

export type DiscoverCategory =
  | 'movies'
  | 'music'
  | 'memes'
  | 'gaming'
  | 'trending'
  | 'facts';

export type ArtworkVariant =
  | 'city-midnight'
  | 'nebula-deck'
  | 'vinyl-prism'
  | 'synth-studio'
  | 'controller-prism'
  | 'sound-horizon'
  | 'retro-arc'
  | 'forest-signal'
  | 'cinema-reel'
  | 'stage-beams'
  | 'cosmic-wave'
  | 'neon-rain'
  | 'coffee-loop'
  | 'arcade-grid'
  | 'vinyl-amber'
  | 'fact-globe'
  | 'comedy-mic'
  | 'sunset-drive'
  | 'meme-wifi'
  | 'meme-alarm'
  | 'meme-boss'
  | 'meme-tabs'
  | 'meme-movie'
  | 'meme-snack'
  | 'meme-battery'
  | 'meme-playlist'
  | 'meme-patch'
  | 'meme-group';

export interface EntertainmentItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: DiscoverCategory;
  categoryLabel: string;
  meta: string;
  durationOrRead: string;
  releaseLabel: string;
  artwork: ArtworkVariant;
  accentFrom: string;
  accentTo: string;
  isFeatured?: boolean;
  isRecentlyAdded?: boolean;
  isDailyPick?: boolean;
  highlights: string[];
  linkedTrackId?: string;
  linkedGameId?: MiniGameId;
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  playlistId: string;
  mood: 'synthwave' | 'lofi' | 'ambient' | 'chillhop' | 'retrowave' | 'house';
  bpm: number;
  durationSec: number;
  keyLabel: string;
  artwork: ArtworkVariant;
  accentFrom: string;
  accentTo: string;
  description: string;
  chordRoots: number[];
  progressionSemitones: number[][];
  hasDrums: boolean;
  arpPattern: number[];
}

export interface Playlist {
  id: string;
  title: string;
  curator: string;
  description: string;
  artwork: ArtworkVariant;
  accentFrom: string;
  accentTo: string;
  moodLabel: string;
}

export type MemeCategory =
  | 'Tech & Wi-Fi'
  | 'Everyday Life'
  | 'Gaming'
  | 'Movies & Music'
  | 'School & Work';

export interface MemeItem {
  id: string;
  title: string;
  setup: string;
  punchline: string;
  category: MemeCategory;
  caption: string;
  artwork: ArtworkVariant;
  accentFrom: string;
  accentTo: string;
}

export interface TrendingStory {
  id: string;
  title: string;
  summary: string;
  body: string[];
  topic: 'Cinema' | 'Music' | 'Gaming' | 'Culture' | 'Tech';
  editionLabel: string;
  readTime: string;
  artwork: ArtworkVariant;
  accentFrom: string;
  accentTo: string;
  isLead?: boolean;
}

export type MiniGameId = 'tictactoe' | 'rps' | 'memory' | 'number-guess';

export interface GameScores {
  tttWins: number;
  tttLosses: number;
  tttDraws: number;
  rpsWins: number;
  rpsLosses: number;
  rpsDraws: number;
  rpsStreak: number;
  rpsBestStreak: number;
  memoryBestMoves: number | null;
  memoryBestSeconds: number | null;
  guessBestAttempts: Record<'easy' | 'classic' | 'hard', number | null>;
}

export interface SavedFavourite {
  id: string;
  kind: 'discover' | 'music' | 'meme' | 'trending';
  title: string;
  subtitle: string;
  categoryLabel: string;
  artwork: ArtworkVariant;
  accentFrom: string;
  accentTo: string;
  savedAt: number;
}
