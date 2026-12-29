import React, { useState, useEffect } from 'react';
import { Heart, Menu, X } from 'lucide-react';
import { SectionId } from '../types/vybz';

interface NavbarProps {
  activeSection: SectionId;
  favouritesCount: number;
  onNavigate: (section: SectionId) => void;
}

const NAV_LINKS: { id: SectionId; label: string }[] = [
  { id: 'discover', label: 'Discover' },
  { id: 'games', label: 'Mini Games' },
  { id: 'memes', label: 'Meme Zone' },
  { id: 'music', label: 'Music Zone' },
  { id: 'trending', label: 'Trending' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  favouritesCount,
  onNavigate,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id: SectionId) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'vybz-glass border-b border-white/[0.08]'
          : 'bg-[#07070c]/85 border-b border-transparent backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single clean wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-2xl font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:rounded-md"
          aria-label="VYBZ Home"
        >
          VYB
          <span className="bg-gradient-to-r from-[#a78bfa] to-[#3b82f6] bg-clip-text text-transparent">
            Z
          </span>
        </button>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNav(link.id)}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#3b82f6] transition-transform duration-200 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button (Favourites) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('favourites')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
              activeSection === 'favourites'
                ? 'bg-gradient-to-r from-[#7c3aed] to-[#2563eb] text-white shadow-lg shadow-[#7c3aed]/25'
                : 'bg-[#171724] text-zinc-100 border border-white/10 hover:border-[#8b5cf6]/60 hover:bg-[#1e1e2f]'
            }`}
          >
            <Heart
              className={`h-4 w-4 ${activeSection === 'favourites' ? 'fill-current' : 'text-[#a78bfa]'}`}
              aria-hidden="true"
            />
            <span>Favourites</span>
            {favouritesCount > 0 && (
              <span className="tabular-nums text-xs text-white/85">
                {favouritesCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#141420] text-zinc-200 md:hidden hover:bg-[#1e1e2e] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-white/[0.08] bg-[#0b0b12]/95 px-5 py-4 md:hidden animate-vybz-in"
        >
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-base font-medium transition-colors ${
                activeSection === 'home'
                  ? 'bg-[#7c3aed]/20 text-white'
                  : 'text-zinc-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span>Home</span>
            </button>
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNav(link.id)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#7c3aed]/20 text-white'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};
