import React, { useState } from 'react';
import { ArrowDown, ArrowUp, RotateCcw } from 'lucide-react';
import { GameScores } from '../../types/vybz';
import { audioEngine } from '../../utils/audioEngine';

type Difficulty = 'easy' | 'classic' | 'hard';

const RANGES: Record<Difficulty, { label: string; max: number }> = {
  easy: { label: 'Easy (1–50)', max: 50 },
  classic: { label: 'Classic (1–100)', max: 100 },
  hard: { label: 'Hard (1–500)', max: 500 },
};

function randomTarget(max: number): number {
  return Math.floor(Math.random() * max) + 1;
}

interface GuessEntry {
  value: number;
  hint: 'high' | 'low' | 'exact';
  warmth: string;
}

interface NumberGuessProps {
  scores: GameScores;
  sfxEnabled: boolean;
  onWin: (difficulty: Difficulty, attempts: number) => void;
}

export const NumberGuess: React.FC<NumberGuessProps> = ({ scores, sfxEnabled, onWin }) => {
  const [difficulty, setDifficulty] = useState<Difficulty>('classic');
  const [target, setTarget] = useState<number>(() => randomTarget(100));
  const [input, setInput] = useState('');
  const [guesses, setGuesses] = useState<GuessEntry[]>([]);
  const [won, setWon] = useState(false);
  const [error, setError] = useState('');

  const max = RANGES[difficulty].max;

  const startNewGame = (nextDiff: Difficulty = difficulty) => {
    setDifficulty(nextDiff);
    setTarget(randomTarget(RANGES[nextDiff].max));
    setInput('');
    setGuesses([]);
    setWon(false);
    setError('');
  };

  const getWarmth = (diff: number): { label: string; pct: number } => {
    const ratio = diff / max;
    if (diff === 0) return { label: 'Spot on', pct: 100 };
    if (ratio <= 0.04) return { label: 'Scorching close', pct: 92 };
    if (ratio <= 0.1) return { label: 'Very warm', pct: 76 };
    if (ratio <= 0.22) return { label: 'Getting warmer', pct: 55 };
    if (ratio <= 0.4) return { label: 'Cool', pct: 32 };
    return { label: 'Far away', pct: 15 };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (won) return;
    const num = Number(input);
    if (!Number.isInteger(num) || num < 1 || num > max) {
      setError(`Enter a whole number between 1 and ${max}.`);
      audioEngine.playSfx('wrong', sfxEnabled);
      return;
    }

    setError('');
    const diff = Math.abs(num - target);
    const { label } = getWarmth(diff);
    const hint: GuessEntry['hint'] = num === target ? 'exact' : num > target ? 'high' : 'low';
    const nextGuesses = [{ value: num, hint, warmth: label }, ...guesses];
    setGuesses(nextGuesses);
    setInput('');

    if (hint === 'exact') {
      setWon(true);
      audioEngine.playSfx('win', sfxEnabled);
      onWin(difficulty, nextGuesses.length);
    } else {
      audioEngine.playSfx('click', sfxEnabled);
    }
  };

  const last = guesses[0];
  const warmthPct = last ? getWarmth(Math.abs(last.value - target)).pct : 0;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
      <div className="lg:col-span-5 space-y-5">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">Number Guessing</h2>
          <p className="mt-1.5 text-sm text-zinc-400">
            Track down the hidden number using higher/lower clues and the warmth indicator.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(['easy', 'classic', 'hard'] as Difficulty[]).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => startNewGame(d)}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                difficulty === d
                  ? 'bg-gradient-to-r from-[#7c3aed] to-[#2563eb] text-white'
                  : 'bg-[#171724] text-zinc-300 border border-white/10 hover:text-white'
              }`}
            >
              {RANGES[d].label}
            </button>
          ))}
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-[#161622] p-5 space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-zinc-400">Attempts</p>
              <p className="mt-1 font-mono text-2xl font-semibold text-white tabular-nums">
                {guesses.length}
              </p>
            </div>
            <div>
              <p className="text-xs text-zinc-400">Best ({difficulty})</p>
              <p className="mt-1 font-mono text-2xl font-semibold text-[#c4b5fd] tabular-nums">
                {scores.guessBestAttempts[difficulty] !== null
                  ? scores.guessBestAttempts[difficulty]
                  : '—'}
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => startNewGame(difficulty)}
          className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#07070c] hover:bg-zinc-200 transition-colors cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>New Secret Number</span>
        </button>
      </div>

      <div className="lg:col-span-7 space-y-6">
        <div className="rounded-2xl border border-white/[0.08] bg-[#161622] p-6 sm:p-8">
          <p className="text-sm text-zinc-400">Guess a number from 1 to {max}</p>

          <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input
              type="number"
              min={1}
              max={max}
              value={input}
              disabled={won}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Enter 1–${max}`}
              aria-label="Your guess"
              className="flex-1 rounded-xl border border-white/12 bg-[#0f0f18] px-4 py-3 font-mono text-lg text-white tabular-nums placeholder:text-zinc-600 focus:border-[#8b5cf6] focus:outline-none disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={won}
              className="rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#2563eb] px-6 py-3 text-sm font-semibold text-white hover:opacity-95 transition-opacity disabled:opacity-50 whitespace-nowrap cursor-pointer"
            >
              Submit Guess
            </button>
          </form>

          {error && <p className="mt-2.5 text-xs text-rose-400">{error}</p>}

          {/* Feedback & warmth meter */}
          {last && (
            <div className="mt-6 space-y-3" role="status" aria-live="polite">
              <div className="flex items-center justify-between text-sm">
                <span className="inline-flex items-center gap-2 font-medium text-white">
                  {last.hint === 'exact' ? (
                    <span className="text-emerald-400">You found {target} in {guesses.length} tries!</span>
                  ) : last.hint === 'high' ? (
                    <>
                      <ArrowDown className="h-4 w-4 text-[#60a5fa]" aria-hidden="true" />
                      <span>{last.value} is too high — aim lower</span>
                    </>
                  ) : (
                    <>
                      <ArrowUp className="h-4 w-4 text-[#a78bfa]" aria-hidden="true" />
                      <span>{last.value} is too low — aim higher</span>
                    </>
                  )}
                </span>
                <span className="text-xs text-zinc-400">{last.warmth}</span>
              </div>

              <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] transition-all duration-300"
                  style={{ width: `${warmthPct}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* History */}
        {guesses.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-medium text-zinc-400">Guess History</p>
            <div className="flex flex-wrap gap-2">
              {guesses.map((g, i) => (
                <div
                  key={`${g.value}-${i}`}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs tabular-nums ${
                    g.hint === 'exact'
                      ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                      : 'border-white/10 bg-[#161622] text-zinc-300'
                  }`}
                >
                  <span>{g.value}</span>
                  <span className="text-zinc-500">
                    {g.hint === 'exact' ? '✓' : g.hint === 'high' ? '↓' : '↑'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
