import React, { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { GameScores } from '../../types/vybz';
import { audioEngine } from '../../utils/audioEngine';

type Cell = 'X' | 'O' | null;
type Mode = 'smart' | 'easy' | 'pvp';

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function checkWinner(board: Cell[]): { winner: Cell; line: number[] } {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  return { winner: null, line: [] };
}

function minimax(board: Cell[], isMaximizing: boolean): number {
  const { winner } = checkWinner(board);
  if (winner === 'O') return 10;
  if (winner === 'X') return -10;
  if (board.every(Boolean)) return 0;

  if (isMaximizing) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        board[i] = 'O';
        best = Math.max(best, minimax(board, false));
        board[i] = null;
      }
    }
    return best;
  }
  let best = Infinity;
  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      board[i] = 'X';
      best = Math.min(best, minimax(board, true));
      board[i] = null;
    }
  }
  return best;
}

function pickBotMove(board: Cell[], mode: 'easy' | 'smart'): number {
  const empty = board.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0);
  if (empty.length === 0) return -1;
  if (mode === 'easy') {
    return empty[Math.floor(Math.random() * empty.length)];
  }
  let bestScore = -Infinity;
  let move = empty[0];
  for (const idx of empty) {
    const next = [...board];
    next[idx] = 'O';
    const score = minimax(next, false);
    if (score > bestScore) {
      bestScore = score;
      move = idx;
    }
  }
  return move;
}

interface TicTacToeProps {
  scores: GameScores;
  sfxEnabled: boolean;
  onResult: (outcome: 'win' | 'loss' | 'draw') => void;
}

export const TicTacToe: React.FC<TicTacToeProps> = ({ scores, sfxEnabled, onResult }) => {
  const [mode, setMode] = useState<Mode>('smart');
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null));
  const [xTurn, setXTurn] = useState(true);
  const [winner, setWinner] = useState<Cell>(null);
  const [winLine, setWinLine] = useState<number[]>([]);
  const [isDraw, setIsDraw] = useState(false);
  const [botThinking, setBotThinking] = useState(false);

  const resetBoard = (nextMode: Mode = mode) => {
    setMode(nextMode);
    setBoard(Array(9).fill(null));
    setXTurn(true);
    setWinner(null);
    setWinLine([]);
    setIsDraw(false);
    setBotThinking(false);
  };

  const applyMove = (index: number, currentBoard: Cell[], mark: 'X' | 'O') => {
    const updated = [...currentBoard];
    updated[index] = mark;
    setBoard(updated);

    const check = checkWinner(updated);
    if (check.winner) {
      setWinner(check.winner);
      setWinLine(check.line);
      if (mode === 'pvp') {
        audioEngine.playSfx('win', sfxEnabled);
      } else if (check.winner === 'X') {
        audioEngine.playSfx('win', sfxEnabled);
        onResult('win');
      } else {
        audioEngine.playSfx('lose', sfxEnabled);
        onResult('loss');
      }
      return true;
    }

    if (updated.every(Boolean)) {
      setIsDraw(true);
      audioEngine.playSfx('draw', sfxEnabled);
      if (mode !== 'pvp') onResult('draw');
      return true;
    }

    setXTurn(mark === 'O');
    return false;
  };

  useEffect(() => {
    if (mode === 'pvp' || xTurn || winner || isDraw) return;
    setBotThinking(true);
    const timer = window.setTimeout(() => {
      const move = pickBotMove(board, mode);
      setBotThinking(false);
      if (move >= 0) {
        audioEngine.playSfx('click', sfxEnabled);
        applyMove(move, board, 'O');
      }
    }, 360);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [xTurn, mode, winner, isDraw, board]);

  const handleCellClick = (index: number) => {
    if (board[index] || winner || isDraw || botThinking) return;
    if (mode !== 'pvp' && !xTurn) return;
    audioEngine.playSfx('click', sfxEnabled);
    applyMove(index, board, xTurn ? 'X' : 'O');
  };

  const statusText = winner
    ? mode === 'pvp'
      ? `Player ${winner} wins`
      : winner === 'X'
        ? 'You won the round'
        : 'Bot wins the round'
    : isDraw
      ? 'Round ended in a draw'
      : botThinking
        ? 'Bot is choosing a square...'
        : mode === 'pvp'
          ? `Player ${xTurn ? 'X' : 'O'}’s turn`
          : 'Your turn (X)';

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
      <div className="lg:col-span-5 space-y-5">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">Tic Tac Toe</h2>
          <p className="mt-1.5 text-sm text-zinc-400">
            Claim three marks in a row horizontally, vertically, or diagonally. Switch between a smart bot, casual bot, or local two-player mode.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'smart', label: 'Smart Bot' },
              { id: 'easy', label: 'Easy Bot' },
              { id: 'pvp', label: '2 Players' },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => resetBoard(m.id)}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                mode === m.id
                  ? 'bg-gradient-to-r from-[#7c3aed] to-[#2563eb] text-white'
                  : 'bg-[#171724] text-zinc-300 border border-white/10 hover:text-white'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-[#161622] p-5">
          <p className="text-xs text-zinc-400">Match Record vs Bot</p>
          <div className="mt-3 grid grid-cols-3 gap-3 text-center">
            <div>
              <p className="font-mono text-2xl font-semibold text-white tabular-nums">{scores.tttWins}</p>
              <p className="mt-0.5 text-xs text-zinc-400">Wins</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-white tabular-nums">{scores.tttDraws}</p>
              <p className="mt-0.5 text-xs text-zinc-400">Draws</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-white tabular-nums">{scores.tttLosses}</p>
              <p className="mt-0.5 text-xs text-zinc-400">Losses</p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => resetBoard(mode)}
          className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#07070c] hover:bg-zinc-200 transition-colors cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>New Round</span>
        </button>
      </div>

      <div className="lg:col-span-7 flex flex-col items-center">
        <p className="mb-4 text-sm font-medium text-[#c4b5fd]" role="status" aria-live="polite">
          {statusText}
        </p>
        <div className="grid w-full max-w-[360px] grid-cols-3 gap-3">
          {board.map((cell, idx) => {
            const isWinCell = winLine.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleCellClick(idx)}
                disabled={Boolean(cell) || Boolean(winner) || isDraw || botThinking}
                aria-label={`Square ${idx + 1}${cell ? `, ${cell}` : ', empty'}`}
                className={`aspect-square rounded-2xl border text-5xl font-display font-extrabold transition-all duration-150 flex items-center justify-center cursor-pointer disabled:cursor-default ${
                  isWinCell
                    ? 'border-[#a78bfa] bg-gradient-to-br from-[#7c3aed]/40 to-[#2563eb]/40 text-white shadow-lg shadow-[#7c3aed]/25 scale-[1.03]'
                    : cell
                      ? 'border-white/15 bg-[#181826] text-white'
                      : 'border-white/10 bg-[#12121b] hover:border-[#8b5cf6]/60 hover:bg-[#191929]'
                }`}
              >
                <span
                  className={
                    cell === 'X'
                      ? 'bg-gradient-to-br from-[#c4b5fd] to-[#8b5cf6] bg-clip-text text-transparent'
                      : 'bg-gradient-to-br from-[#93c5fd] to-[#3b82f6] bg-clip-text text-transparent'
                  }
                >
                  {cell}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
