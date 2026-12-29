import { GameScores, SavedFavourite } from '../types/vybz';

const FAVOURITES_KEY = 'vybz_favourites_v1';
const SCORES_KEY = 'vybz_game_scores_v1';
const SFX_KEY = 'vybz_sfx_enabled_v1';

export const DEFAULT_GAME_SCORES: GameScores = {
  tttWins: 0,
  tttLosses: 0,
  tttDraws: 0,
  rpsWins: 0,
  rpsLosses: 0,
  rpsDraws: 0,
  rpsStreak: 0,
  rpsBestStreak: 0,
  memoryBestMoves: null,
  memoryBestSeconds: null,
  guessBestAttempts: {
    easy: null,
    classic: null,
    hard: null,
  },
};

export function loadFavourites(): SavedFavourite[] {
  try {
    const raw = window.localStorage.getItem(FAVOURITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveFavourites(items: SavedFavourite[]): boolean {
  try {
    window.localStorage.setItem(FAVOURITES_KEY, JSON.stringify(items));
    return true;
  } catch {
    return false;
  }
}

export function loadGameScores(): GameScores {
  try {
    const raw = window.localStorage.getItem(SCORES_KEY);
    if (!raw) return DEFAULT_GAME_SCORES;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_GAME_SCORES,
      ...parsed,
      guessBestAttempts: {
        ...DEFAULT_GAME_SCORES.guessBestAttempts,
        ...(parsed?.guessBestAttempts ?? {}),
      },
    };
  } catch {
    return DEFAULT_GAME_SCORES;
  }
}

export function saveGameScores(scores: GameScores): void {
  try {
    window.localStorage.setItem(SCORES_KEY, JSON.stringify(scores));
  } catch {
    // Ignore storage errors gracefully
  }
}

export function loadSfxEnabled(): boolean {
  try {
    const raw = window.localStorage.getItem(SFX_KEY);
    if (raw === null) return true;
    return raw === 'true';
  } catch {
    return true;
  }
}

export function saveSfxEnabled(enabled: boolean): void {
  try {
    window.localStorage.setItem(SFX_KEY, String(enabled));
  } catch {
    // Ignore storage errors gracefully
  }
}

export function clearAllVybzStorage(): void {
  try {
    window.localStorage.removeItem(FAVOURITES_KEY);
    window.localStorage.removeItem(SCORES_KEY);
  } catch {
    // Ignore storage errors gracefully
  }
}
