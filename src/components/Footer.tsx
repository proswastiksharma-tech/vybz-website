import React from 'react';
import { SectionId } from '../types/vybz';

interface FooterProps {
  onNavigate: (section: SectionId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const nav = (id: SectionId) => {
    onNavigate(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-24 border-t border-white/[0.08] bg-[#090910]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => nav('home')}
              className="font-display text-2xl font-extrabold tracking-tight text-white cursor-pointer"
            >
              VYB
              <span className="bg-gradient-to-r from-[#a78bfa] to-[#3b82f6] bg-clip-text text-transparent">
                Z
              </span>
            </button>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
              Your world. Your entertainment. Curated discovery, original browser-synthesized audio previews, clean memes, sample culture stories, and playable mini-games.
            </p>
            <p className="mt-4 text-xs text-zinc-500">
              All music demos are original Web Audio compositions. Trending articles and catalog spotlights use clearly labeled sample content. Favourites and high scores stay locally in your browser.
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h3 className="font-display text-sm font-semibold text-white">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li>
                <button type="button" onClick={() => nav('home')} className="hover:text-white transition-colors cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => nav('discover')} className="hover:text-white transition-colors cursor-pointer">
                  Discover
                </button>
              </li>
              <li>
                <button type="button" onClick={() => nav('trending')} className="hover:text-white transition-colors cursor-pointer">
                  Trending
                </button>
              </li>
              <li>
                <button type="button" onClick={() => nav('favourites')} className="hover:text-white transition-colors cursor-pointer">
                  Favourites
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Play & Listen</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li>
                <button type="button" onClick={() => nav('games')} className="hover:text-white transition-colors cursor-pointer">
                  Mini Games
                </button>
              </li>
              <li>
                <button type="button" onClick={() => nav('music')} className="hover:text-white transition-colors cursor-pointer">
                  Music Zone
                </button>
              </li>
              <li>
                <button type="button" onClick={() => nav('memes')} className="hover:text-white transition-colors cursor-pointer">
                  Meme Zone
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} VYBZ Entertainment. Built for safe, account-free browsing.</p>
          <p>No sign-up required · Local storage only</p>
        </div>

        <div className="mt-8 flex flex-col items-center text-center">
          <div
            aria-hidden="true"
            className="h-px w-full max-w-md bg-gradient-to-r from-transparent via-[#8b5cf6]/50 to-transparent"
          />
          <p className="mt-6 font-display text-sm sm:text-base tracking-wide text-zinc-400">
            Created with passion by{' '}
            <span className="bg-gradient-to-r from-[#a78bfa] via-[#8b5cf6] to-[#3b82f6] bg-clip-text font-bold text-transparent drop-shadow-[0_0_14px_rgba(139,92,246,0.55)]">
              Swastik Kaushik
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};
