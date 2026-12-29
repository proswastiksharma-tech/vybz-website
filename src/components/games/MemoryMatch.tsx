import React, { useEffect, useState } from 'react';
import {
  Camera,
  Cloud,
  Compass,
  Disc,
  Flame,
  Gamepad2,
  Headphones,
  Moon,
  Music,
  Orbit,
  Radio,
  RotateCcw,
  Star,
  Sun,
  Trophy,
  Zap,
} from 'lucide-react';
import { GameScores } from '../../types/vybz';
import { audioEngine, formatTime } from '../../utils/audioEngine';

type ThemeId = 'media' | 'cosmos';

interface CardData {
  uid: string;
  pairId: number;
  label: string;
  icon: React.FC<{ className?: string }>;
}

const THEMES: Record<ThemeId, { label: string; items: { label: string; icon: React.FC<{ className?: string }> }[] }> = {
  media: {
    label: 'Audio & Cinema',
    items: [
      { label: 'Headphones', icon: Headphones },
      { label: 'Vinyl Disc', icon: Disc },
      { label: 'Camera', icon: Camera },
      { label: 'Gamepad', icon: Gamepad2 },
      { label: 'Radio', icon: Radio },
      { label: 'Music Note', icon: Music },
      { label: 'Trophy', icon: Trophy },
      { label: 'Zap', icon: Zap },
    ],
  },
  cosmos: {
    label: 'Night & Cosmos',
    items: [
      { label: 'Moon', icon: Moon },
      { label: 'Star', icon: Star },
      { label: 'Orbit', icon: Orbit },
      { label: 'Sun', icon: Sun },
      { label: 'Cloud', icon: Cloud },
      { label: 'Compass', icon: Compass },
      { label: 'Flame', icon: Flame },
      { label: 'Bolt', icon: Zap },
    ],
  },
};

function buildDeck(theme: ThemeId): CardData[] {
  const source = THEMES[theme].items;
  const deck: CardData[] = [];
  source.forEach((item, idx) => {
    deck.push({ uid: `${idx}-a`, pairId: idx, label: item.label, icon: item.icon });
    deck.push({ uid: `${idx}-b`, pairId: idx, label: item.label, icon: item.icon });
  });
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

interface MemoryMatchProps {
  scores: GameScores;
  sfxEnabled: boolean;
  onComplete: (moves: number, seconds: number) => void;
}

export const MemoryMatch: React.FC<MemoryMatchProps> = ({ scores, sfxEnabled, onComplete }) => {
  const [theme, setTheme] = useState<ThemeId>('media');
  const [deck, setDeck] = useState<CardData[]>(() => buildDeck('media'));
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const [locked, setLocked] = useState(false);

  const isComplete = matched.length === 8;

  useEffect(() => {
    if (!started || isComplete) return;
    const t = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [started, isComplete]);

  const restart = (nextTheme: ThemeId = theme) => {
    setTheme(nextTheme);
    setDeck(buildDeck(nextTheme));
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setSeconds(0);
    setStarted(false);
    setLocked(false);
  };

  const handleFlip = (card: CardData) => {
    if (locked || flipped.includes(card.uid) || matched.includes(card.pairId)) return;
    if (!started) setStarted(true);

    audioEngine.playSfx('flip', sfxEnabled);
    const nextFlipped = [...flipped, card.uid];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const firstCard = deck.find((c) => c.uid === nextFlipped[0])!;
      if (firstCard.pairId === card.pairId) {
        const nextMatched = [...matched, card.pairId];
        setMatched(nextMatched);
        setFlipped([]);
        if (nextMatched.length === 8) {
          audioEngine.playSfx('win', sfxEnabled);
          onComplete(nextMoves, seconds);
        } else {
          audioEngine.playSfx('match', sfxEnabled);
        }
      } else {
        setLocked(true);
        audioEngine.playSfx('wrong', sfxEnabled);
        window.setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 720);
      }
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
      <div className="lg:col-span-5 space-y-5">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">Memory Match</h2>
          <p className="mt-1.5 text-sm text-zinc-400">
            Flip two cards at a time to uncover all 8 matching pairs in as few moves as possible.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(['media', 'cosmos'] as ThemeId[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => restart(t)}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                theme === t
                  ? 'bg-gradient-to-r from-[#7c3aed] to-[#2563eb] text-white'
                  : 'bg-[#171724] text-zinc-300 border border-white/10 hover:text-white'
              }`}
            >
              {THEMES[t].label}
            </button>
          ))}
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-[#161622] p-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-zinc-400">Moves</p>
              <p className="mt-1 font-mono text-2xl font-semibold text-white tabular-nums">{moves}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-400">Elapsed Time</p>
              <p className="mt-1 font-mono text-2xl font-semibold text-white tabular-nums">{formatTime(seconds)}</p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-white/[0.06] flex justify-between text-xs text-zinc-400 tabular-nums">
            <span>Pairs: {matched.length}/8</span>
            <span>
              Best: {scores.memoryBestMoves !== null ? `${scores.memoryBestMoves} moves` : '—'}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => restart(theme)}
          className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#07070c] hover:bg-zinc-200 transition-colors cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Shuffle Board</span>
        </button>
      </div>

      <div className="lg:col-span-7 flex flex-col items-center">
        {isComplete && (
          <div
            role="status"
            aria-live="polite"
            className="mb-5 w-full max-w-[420px] rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-center"
          >
            <p className="font-display text-lg font-bold text-emerald-300">
              Board complete in {moves} moves ({formatTime(seconds)})!
            </p>
          </div>
        )}

        <div className="grid w-full max-w-[420px] grid-cols-4 gap-3">
          {deck.map((card) => {
            const isMatched = matched.includes(card.pairId);
            const isRevealed = isMatched || flipped.includes(card.uid);
            const Icon = card.icon;

            return (
              <button
                key={card.uid}
                type="button"
                onClick={() => handleFlip(card)}
                disabled={isRevealed || locked}
                aria-label={isRevealed ? card.label : 'Hidden memory card'}
                className={`aspect-square rounded-2xl border flex items-center justify-center transition-all duration-200 cursor-pointer disabled:cursor-default ${
                  isMatched
                    ? 'border-[#8b5cf6] bg-gradient-to-br from-[#7c3aed]/35 to-[#2563eb]/35 text-white scale-[0.98]'
                    : isRevealed
                      ? 'border-[#60a5fa] bg-[#1e1e33] text-white'
                      : 'border-white/10 bg-[#12121c] hover:border-[#8b5cf6]/60 hover:bg-[#19192a]'
                }`}
              >
                {isRevealed ? (
                  <Icon className="h-7 w-7" aria-hidden="true" />
                ) : (
                  <span className="font-display text-sm font-bold text-zinc-600">V</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
