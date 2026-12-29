import React, { useState } from 'react';
import { Hand, RotateCcw, Scissors, Shield } from 'lucide-react';
import { GameScores } from '../../types/vybz';
import { audioEngine } from '../../utils/audioEngine';

type Choice = 'rock' | 'paper' | 'scissors';

interface ChoiceDef {
  id: Choice;
  label: string;
  beats: Choice;
  icon: React.FC<{ className?: string }>;
}

const CHOICES: ChoiceDef[] = [
  { id: 'rock', label: 'Rock', beats: 'scissors', icon: Shield },
  { id: 'paper', label: 'Paper', beats: 'rock', icon: Hand },
  { id: 'scissors', label: 'Scissors', beats: 'paper', icon: Scissors },
];

interface RockPaperScissorsProps {
  scores: GameScores;
  sfxEnabled: boolean;
  onResult: (outcome: 'win' | 'loss' | 'draw') => void;
}

interface RoundLog {
  id: number;
  player: Choice;
  bot: Choice;
  outcome: 'win' | 'loss' | 'draw';
}

export const RockPaperScissors: React.FC<RockPaperScissorsProps> = ({
  scores,
  sfxEnabled,
  onResult,
}) => {
  const [playerChoice, setPlayerChoice] = useState<Choice | null>(null);
  const [botChoice, setBotChoice] = useState<Choice | null>(null);
  const [outcome, setOutcome] = useState<'win' | 'loss' | 'draw' | null>(null);
  const [history, setHistory] = useState<RoundLog[]>([]);

  const playRound = (choice: Choice) => {
    const bot = CHOICES[Math.floor(Math.random() * CHOICES.length)].id;
    const playerDef = CHOICES.find((c) => c.id === choice)!;

    let res: 'win' | 'loss' | 'draw' = 'draw';
    if (choice === bot) res = 'draw';
    else if (playerDef.beats === bot) res = 'win';
    else res = 'loss';

    setPlayerChoice(choice);
    setBotChoice(bot);
    setOutcome(res);
    setHistory((prev) => [{ id: Date.now(), player: choice, bot, outcome: res }, ...prev].slice(0, 6));

    audioEngine.playSfx(res === 'win' ? 'win' : res === 'loss' ? 'lose' : 'draw', sfxEnabled);
    onResult(res);
  };

  const resetRound = () => {
    setPlayerChoice(null);
    setBotChoice(null);
    setOutcome(null);
  };

  const getLabel = (c: Choice | null) => CHOICES.find((x) => x.id === c)?.label ?? '—';
  const PlayerIcon = CHOICES.find((x) => x.id === playerChoice)?.icon;
  const BotIcon = CHOICES.find((x) => x.id === botChoice)?.icon;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
      <div className="lg:col-span-5 space-y-5">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">Rock Paper Scissors</h2>
          <p className="mt-1.5 text-sm text-zinc-400">
            Pick your move to face the bot. Build a winning streak—your best streak saves locally.
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-[#161622] p-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-zinc-400">Current Streak</p>
              <p className="mt-1 font-mono text-3xl font-semibold text-[#c4b5fd] tabular-nums">
                {scores.rpsStreak}
              </p>
            </div>
            <div>
              <p className="text-xs text-zinc-400">Best Streak</p>
              <p className="mt-1 font-mono text-3xl font-semibold text-[#60a5fa] tabular-nums">
                {scores.rpsBestStreak}
              </p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-white/[0.06] flex justify-between text-xs text-zinc-400 tabular-nums">
            <span>Wins: {scores.rpsWins}</span>
            <span>Draws: {scores.rpsDraws}</span>
            <span>Losses: {scores.rpsLosses}</span>
          </div>
        </div>

        {history.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-medium text-zinc-400">Recent Rounds</p>
            <div className="space-y-1.5">
              {history.map((h) => (
                <div
                  key={h.id}
                  className="flex items-center justify-between rounded-xl bg-[#161622] px-3.5 py-2 text-xs"
                >
                  <span className="text-zinc-300 capitalize">
                    {h.player} vs {h.bot}
                  </span>
                  <span
                    className={`font-medium capitalize ${
                      h.outcome === 'win'
                        ? 'text-emerald-400'
                        : h.outcome === 'loss'
                          ? 'text-rose-400'
                          : 'text-zinc-400'
                    }`}
                  >
                    {h.outcome}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="lg:col-span-7 space-y-6">
        {/* Arena Reveal */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#161622] p-6 sm:p-8 text-center">
          <div className="grid grid-cols-3 items-center gap-4">
            <div>
              <p className="text-xs text-zinc-400">You</p>
              <div className="mx-auto mt-3 flex h-20 w-20 items-center justify-center rounded-2xl border border-[#8b5cf6]/40 bg-[#1d1c30] text-[#c4b5fd]">
                {PlayerIcon ? <PlayerIcon className="h-9 w-9" /> : <span className="text-2xl text-zinc-600">?</span>}
              </div>
              <p className="mt-2 font-display text-sm font-semibold text-white">{getLabel(playerChoice)}</p>
            </div>

            <div>
              <p
                role="status"
                aria-live="polite"
                className={`font-display text-lg sm:text-xl font-bold ${
                  outcome === 'win'
                    ? 'text-emerald-400'
                    : outcome === 'loss'
                      ? 'text-rose-400'
                      : 'text-[#c4b5fd]'
                }`}
              >
                {outcome === 'win'
                  ? 'You Win!'
                  : outcome === 'loss'
                    ? 'Bot Wins'
                    : outcome === 'draw'
                      ? 'Tie Round'
                      : 'VS'}
              </p>
            </div>

            <div>
              <p className="text-xs text-zinc-400">Bot</p>
              <div className="mx-auto mt-3 flex h-20 w-20 items-center justify-center rounded-2xl border border-[#3b82f6]/40 bg-[#172136] text-[#93c5fd]">
                {BotIcon ? <BotIcon className="h-9 w-9" /> : <span className="text-2xl text-zinc-600">?</span>}
              </div>
              <p className="mt-2 font-display text-sm font-semibold text-white">{getLabel(botChoice)}</p>
            </div>
          </div>
        </div>

        {/* Move buttons */}
        <div className="grid grid-cols-3 gap-4">
          {CHOICES.map((c) => {
            const Icon = c.icon;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => playRound(c.id)}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-[#12121b] py-6 px-3 transition-all duration-150 hover:-translate-y-1 hover:border-[#8b5cf6] hover:bg-[#1a1a2b] cursor-pointer"
              >
                <Icon className="h-8 w-8 text-zinc-200 group-hover:text-[#a78bfa] transition-colors" />
                <span className="font-display text-sm sm:text-base font-semibold text-white">
                  {c.label}
                </span>
              </button>
            );
          })}
        </div>

        {outcome && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={resetRound}
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-4 py-2 text-xs font-medium text-zinc-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear Reveal</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
