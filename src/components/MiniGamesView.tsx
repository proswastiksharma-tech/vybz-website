import React from 'react';
import {
  Grid3X3,
  Hand,
  Hash,
  Layers,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { GameScores, MiniGameId } from '../types/vybz';
import { MemoryMatch } from './games/MemoryMatch';
import { NumberGuess } from './games/NumberGuess';
import { RockPaperScissors } from './games/RockPaperScissors';
import { TicTacToe } from './games/TicTacToe';

interface MiniGamesViewProps {
  activeGame: MiniGameId;
  onSelectGame: (game: MiniGameId) => void;
  scores: GameScores;
  sfxEnabled: boolean;
  onToggleSfx: () => void;
  onUpdateScores: (updater: (prev: GameScores) => GameScores) => void;
}

const GAMES: { id: MiniGameId; label: string; tagline: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'tictactoe', label: 'Tic Tac Toe', tagline: 'Bot or 2 players', icon: Grid3X3 },
  { id: 'rps', label: 'Rock Paper Scissors', tagline: 'Chase win streaks', icon: Hand },
  { id: 'memory', label: 'Memory Match', tagline: '16-card icon sprint', icon: Layers },
  { id: 'number-guess', label: 'Number Guessing', tagline: 'Warmth clues', icon: Hash },
];

export const MiniGamesView: React.FC<MiniGamesViewProps> = ({
  activeGame,
  onSelectGame,
  scores,
  sfxEnabled,
  onToggleSfx,
  onUpdateScores,
}) => {
  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 animate-vybz-in">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-[#a78bfa]">Mini Games</p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Play right in your browser
          </h1>
          <p className="mt-3 max-w-xl text-base text-zinc-400">
            Four responsive, distraction-free games with optional synthesized sound effects and local best scores.
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleSfx}
          className="inline-flex items-center gap-2 self-start sm:self-auto rounded-xl border border-white/12 bg-[#141420] px-4 py-2 text-sm font-medium text-zinc-200 hover:border-[#8b5cf6] transition-colors cursor-pointer"
        >
          {sfxEnabled ? (
            <>
              <Volume2 className="h-4 w-4 text-[#a78bfa]" aria-hidden="true" />
              <span>Game SFX On</span>
            </>
          ) : (
            <>
              <VolumeX className="h-4 w-4 text-zinc-500" aria-hidden="true" />
              <span>Game SFX Off</span>
            </>
          )}
        </button>
      </div>

      {/* Game Selector Grid */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" role="tablist" aria-label="Choose a mini game">
        {GAMES.map((g) => {
          const Icon = g.icon;
          const active = activeGame === g.id;
          return (
            <button
              key={g.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectGame(g.id)}
              className={`flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-all duration-150 cursor-pointer ${
                active
                  ? 'border-[#8b5cf6] bg-gradient-to-br from-[#7c3aed]/25 to-[#2563eb]/20 text-white shadow-lg shadow-[#7c3aed]/15'
                  : 'border-white/[0.07] bg-[#12121b] text-zinc-300 hover:border-white/20 hover:bg-[#161623]'
              }`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  active ? 'bg-gradient-to-r from-[#7c3aed] to-[#2563eb] text-white' : 'bg-white/5 text-[#a78bfa]'
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block truncate font-display text-base font-semibold text-white">
                  {g.label}
                </span>
                <span className="block truncate text-xs text-zinc-400">{g.tagline}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Game Surface */}
      <section className="mt-8 rounded-3xl border border-white/[0.09] bg-[#101018] p-6 sm:p-10">
        {activeGame === 'tictactoe' && (
          <TicTacToe
            scores={scores}
            sfxEnabled={sfxEnabled}
            onResult={(outcome) =>
              onUpdateScores((prev) => ({
                ...prev,
                tttWins: prev.tttWins + (outcome === 'win' ? 1 : 0),
                tttDraws: prev.tttDraws + (outcome === 'draw' ? 1 : 0),
                tttLosses: prev.tttLosses + (outcome === 'loss' ? 1 : 0),
              }))
            }
          />
        )}

        {activeGame === 'rps' && (
          <RockPaperScissors
            scores={scores}
            sfxEnabled={sfxEnabled}
            onResult={(outcome) =>
              onUpdateScores((prev) => {
                const nextStreak = outcome === 'win' ? prev.rpsStreak + 1 : outcome === 'loss' ? 0 : prev.rpsStreak;
                return {
                  ...prev,
                  rpsWins: prev.rpsWins + (outcome === 'win' ? 1 : 0),
                  rpsDraws: prev.rpsDraws + (outcome === 'draw' ? 1 : 0),
                  rpsLosses: prev.rpsLosses + (outcome === 'loss' ? 1 : 0),
                  rpsStreak: nextStreak,
                  rpsBestStreak: Math.max(prev.rpsBestStreak, nextStreak),
                };
              })
            }
          />
        )}

        {activeGame === 'memory' && (
          <MemoryMatch
            scores={scores}
            sfxEnabled={sfxEnabled}
            onComplete={(moves, seconds) =>
              onUpdateScores((prev) => ({
                ...prev,
                memoryBestMoves:
                  prev.memoryBestMoves === null ? moves : Math.min(prev.memoryBestMoves, moves),
                memoryBestSeconds:
                  prev.memoryBestSeconds === null ? seconds : Math.min(prev.memoryBestSeconds, seconds),
              }))
            }
          />
        )}

        {activeGame === 'number-guess' && (
          <NumberGuess
            scores={scores}
            sfxEnabled={sfxEnabled}
            onWin={(difficulty, attempts) =>
              onUpdateScores((prev) => {
                const prevBest = prev.guessBestAttempts[difficulty];
                return {
                  ...prev,
                  guessBestAttempts: {
                    ...prev.guessBestAttempts,
                    [difficulty]: prevBest === null ? attempts : Math.min(prevBest, attempts),
                  },
                };
              })
            }
          />
        )}
      </section>
    </div>
  );
};
