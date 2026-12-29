import React from 'react';
import { ArtworkVariant } from '../types/vybz';

interface MediaArtworkProps {
  variant: ArtworkVariant;
  accentFrom?: string;
  accentTo?: string;
  className?: string;
  alt?: string;
}

export const MediaArtwork: React.FC<MediaArtworkProps> = ({
  variant,
  accentFrom = '#6d28d9',
  accentTo = '#2563eb',
  className = '',
  alt = 'VYBZ artwork',
}) => {
  const uid = React.useId().replace(/:/g, '');

  const renderIllustration = () => {
    switch (variant) {
      case 'city-midnight':
        return (
          <svg viewBox="0 0 640 360" className="h-full w-full" aria-label={alt} role="img">
            <defs>
              <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#080814" />
                <stop offset="55%" stopColor="#141129" />
                <stop offset="100%" stopColor="#0b1836" />
              </linearGradient>
              <radialGradient id={`glow-${uid}`} cx="52%" cy="38%" r="50%">
                <stop offset="0%" stopColor={accentFrom} stopOpacity="0.65" />
                <stop offset="60%" stopColor={accentTo} stopOpacity="0.22" />
                <stop offset="100%" stopColor="#080814" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={`road-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#171430" />
                <stop offset="100%" stopColor="#07070d" />
              </linearGradient>
            </defs>
            <rect width="640" height="360" fill={`url(#bg-${uid})`} />
            <rect width="640" height="360" fill={`url(#glow-${uid})`} />
            {/* Moon halo */}
            <circle cx="332" cy="118" r="56" fill="#a78bfa" fillOpacity="0.14" />
            <circle cx="332" cy="118" r="24" fill="#ddd6fe" fillOpacity="0.82" />
            {/* City skyline silhouettes */}
            <path
              d="M0 250 L0 165 L48 165 L48 135 L96 135 L96 205 L128 205 L128 110 L176 110 L176 190 L214 190 L214 148 L256 148 L256 218 L392 218 L392 142 L438 142 L438 92 L486 92 L486 168 L528 168 L528 124 L582 124 L582 186 L640 186 L640 250 Z"
              fill="#0b0b16"
            />
            {/* Glowing window accents */}
            <g fill="#60a5fa" fillOpacity="0.6">
              <rect x="142" y="128" width="8" height="3" />
              <rect x="156" y="140" width="8" height="3" />
              <rect x="142" y="156" width="12" height="3" />
              <rect x="452" y="110" width="10" height="3" />
              <rect x="466" y="128" width="8" height="3" />
              <rect x="544" y="142" width="14" height="3" />
              <rect x="60" y="152" width="10" height="3" />
            </g>
            <g fill="#a78bfa" fillOpacity="0.7">
              <rect x="228" y="164" width="10" height="3" />
              <rect x="406" y="158" width="12" height="3" />
              <rect x="452" y="146" width="18" height="3" />
              <rect x="142" y="176" width="14" height="3" />
            </g>
            {/* Wet avenue perspective reflection */}
            <rect x="0" y="250" width="640" height="110" fill={`url(#road-${uid})`} />
            <polygon points="310,250 330,250 470,360 170,360" fill="#1e1b4b" fillOpacity="0.55" />
            <line x1="320" y1="258" x2="320" y2="360" stroke="#8b5cf6" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="10 10" />
            <rect x="115" y="268" width="410" height="1.5" fill="#60a5fa" fillOpacity="0.28" />
            <rect x="165" y="290" width="310" height="2" fill="#a78bfa" fillOpacity="0.32" />
            <rect x="210" y="320" width="220" height="2" fill="#38bdf8" fillOpacity="0.25" />
          </svg>
        );

      case 'nebula-deck':
        return (
          <svg viewBox="0 0 640 360" className="h-full w-full" aria-label={alt} role="img">
            <defs>
              <radialGradient id={`neb-${uid}`} cx="50%" cy="46%" r="55%">
                <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.88" />
                <stop offset="30%" stopColor={accentFrom} stopOpacity="0.72" />
                <stop offset="68%" stopColor={accentTo} stopOpacity="0.38" />
                <stop offset="100%" stopColor="#050510" stopOpacity="1" />
              </radialGradient>
            </defs>
            <rect width="640" height="360" fill="#06060e" />
            {/* Observation window frame */}
            <rect x="64" y="36" width="512" height="248" rx="44" fill={`url(#neb-${uid})`} />
            {/* Subtle stars */}
            <g fill="#f8fafc" fillOpacity="0.8">
              <circle cx="150" cy="84" r="1.5" />
              <circle cx="215" cy="128" r="1" />
              <circle cx="468" cy="96" r="1.8" />
              <circle cx="512" cy="158" r="1.2" />
              <circle cx="182" cy="204" r="1.3" />
              <circle cx="422" cy="198" r="1" />
              <circle cx="305" cy="74" r="1.6" />
            </g>
            {/* Orbital ring */}
            <ellipse
              cx="320"
              cy="160"
              rx="190"
              ry="42"
              transform="rotate(-11 320 160)"
              fill="none"
              stroke="#e0e7ff"
              strokeOpacity="0.35"
              strokeWidth="2"
            />
            {/* Deck silhouette */}
            <path d="M0 0 H640 V360 H0 Z M108 36 H532 A44 44 0 0 1 576 80 V240 A44 44 0 0 1 532 284 H108 A44 44 0 0 1 64 240 V80 A44 44 0 0 1 108 36 Z" fill="#090912" fillRule="evenodd" />
            <rect x="112" y="284" width="416" height="4" fill="#8b5cf6" fillOpacity="0.35" />
            {/* Lone figure silhouette */}
            <circle cx="320" cy="212" r="13" fill="#07070d" />
            <path d="M300 228 C300 222 340 222 340 228 L345 292 H295 Z" fill="#07070d" />
            <rect x="0" y="290" width="640" height="70" fill="#06060b" />
            <line x1="120" y1="304" x2="520" y2="304" stroke="#60a5fa" strokeOpacity="0.24" strokeWidth="1.5" />
          </svg>
        );

      case 'vinyl-prism':
      case 'vinyl-amber':
        return (
          <svg viewBox="0 0 480 480" className="h-full w-full" aria-label={alt} role="img">
            <defs>
              <radialGradient id={`vbg-${uid}`} cx="50%" cy="50%" r="60%">
                <stop offset="0%" stopColor={accentFrom} stopOpacity="0.45" />
                <stop offset="55%" stopColor={accentTo} stopOpacity="0.2" />
                <stop offset="100%" stopColor="#090912" />
              </radialGradient>
              <linearGradient id={`vdisc-${uid}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1e1b2e" />
                <stop offset="50%" stopColor="#0b0b12" />
                <stop offset="100%" stopColor="#19233d" />
              </linearGradient>
              <linearGradient id={`vlabel-${uid}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={accentFrom} />
                <stop offset="100%" stopColor={accentTo} />
              </linearGradient>
            </defs>
            <rect width="480" height="480" fill="#0a0a12" />
            <rect width="480" height="480" fill={`url(#vbg-${uid})`} />
            <circle cx="240" cy="240" r="168" fill={`url(#vdisc-${uid})`} stroke="rgba(196,181,253,0.28)" strokeWidth="2" />
            {[146, 128, 110, 92, 74].map((r) => (
              <circle
                key={r}
                cx="240"
                cy="240"
                r={r}
                fill="none"
                stroke="#e0e7ff"
                strokeOpacity="0.09"
                strokeWidth="1.2"
              />
            ))}
            <path d="M240 240 L102 142 A168 168 0 0 1 215 74 Z" fill="#a78bfa" fillOpacity="0.14" />
            <path d="M240 240 L378 338 A168 168 0 0 1 265 406 Z" fill="#60a5fa" fillOpacity="0.14" />
            <circle cx="240" cy="240" r="56" fill={`url(#vlabel-${uid})`} />
            <circle cx="240" cy="240" r="12" fill="#0a0a12" />
            <circle cx="240" cy="240" r="5" fill="#c4b5fd" fillOpacity="0.6" />
          </svg>
        );

      case 'synth-studio':
        return (
          <svg viewBox="0 0 640 360" className="h-full w-full" aria-label={alt} role="img">
            <defs>
              <linearGradient id={`sybg-${uid}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#090913" />
                <stop offset="100%" stopColor="#141328" />
              </linearGradient>
              <radialGradient id={`syg-${uid}`} cx="70%" cy="25%" r="55%">
                <stop offset="0%" stopColor={accentFrom} stopOpacity="0.48" />
                <stop offset="100%" stopColor="#090913" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="640" height="360" fill={`url(#sybg-${uid})`} />
            <rect width="640" height="360" fill={`url(#syg-${uid})`} />
            {/* Sound wave curves */}
            <path d="M0 110 Q160 55 320 115 T640 96" fill="none" stroke="#8b5cf6" strokeOpacity="0.45" strokeWidth="2.5" />
            <path d="M0 132 Q160 180 320 118 T640 138" fill="none" stroke="#3b82f6" strokeOpacity="0.38" strokeWidth="2" />
            {/* Synth chassis */}
            <rect x="74" y="168" width="492" height="148" rx="18" fill="#11111c" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
            {/* Tactile rotary knobs */}
            {[124, 184, 244, 304].map((cx, i) => (
              <g key={cx}>
                <circle cx={cx} cy="212" r="18" fill="#1b1b2b" stroke="rgba(167,139,250,0.45)" strokeWidth="1.5" />
                <line
                  x1={cx}
                  y1="212"
                  x2={cx + Math.cos((-2 + i * 0.8)) * 11}
                  y2={212 + Math.sin((-2 + i * 0.8)) * 11}
                  stroke="#c4b5fd"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </g>
            ))}
            {/* Mini faders */}
            {[378, 412, 446, 480, 514].map((x, idx) => (
              <g key={x}>
                <rect x={x} y="192" width="6" height="44" rx="3" fill="#232336" />
                <rect x={x - 5} y={198 + (idx % 3) * 10} width="16" height="10" rx="2" fill={idx % 2 === 0 ? accentFrom : accentTo} />
              </g>
            ))}
            {/* Keyboard keys */}
            <g transform="translate(96,252)">
              {Array.from({ length: 14 }).map((_, i) => (
                <rect key={i} x={i * 32} y="0" width="29" height="48" rx="3" fill="#e5e7f5" fillOpacity="0.88" />
              ))}
              {[0, 1, 3, 4, 5, 7, 8, 10, 11, 12].map((i) => (
                <rect key={i} x={i * 32 + 20} y="0" width="18" height="29" rx="2" fill="#0d0d16" />
              ))}
            </g>
          </svg>
        );

      case 'controller-prism':
        return (
          <svg viewBox="0 0 640 360" className="h-full w-full" aria-label={alt} role="img">
            <defs>
              <radialGradient id={`cg-${uid}`} cx="62%" cy="46%" r="55%">
                <stop offset="0%" stopColor={accentFrom} stopOpacity="0.45" />
                <stop offset="55%" stopColor={accentTo} stopOpacity="0.2" />
                <stop offset="100%" stopColor="#080810" />
              </radialGradient>
            </defs>
            <rect width="640" height="360" fill="#090912" />
            <rect width="640" height="360" fill={`url(#cg-${uid})`} />
            {/* Refracted light rays */}
            <polygon points="430,175 640,120 640,165" fill="#8b5cf6" fillOpacity="0.24" />
            <polygon points="430,185 640,220 640,262" fill="#3b82f6" fillOpacity="0.24" />
            {/* Geometric prism */}
            <polygon points="445,86 520,256 362,256" fill="rgba(255,255,255,0.06)" stroke="#c4b5fd" strokeOpacity="0.65" strokeWidth="2" />
            <line x1="445" y1="86" x2="435" y2="256" stroke="#60a5fa" strokeOpacity="0.4" strokeWidth="1.5" />
            {/* Sleek matte controller silhouette */}
            <g transform="translate(86, 118)">
              <path
                d="M72 30 H188 C218 30 242 54 248 92 L254 134 C258 160 232 174 212 156 L186 130 H74 L48 156 C28 174 2 160 6 134 L12 92 C18 54 42 30 72 30 Z"
                fill="#141422"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="2"
              />
              {/* D-pad */}
              <rect x="64" y="64" width="12" height="34" rx="2" fill="#2c2c42" />
              <rect x="53" y="75" width="34" height="12" rx="2" fill="#2c2c42" />
              {/* Action buttons */}
              <circle cx="192" cy="64" r="6.5" fill="#8b5cf6" />
              <circle cx="208" cy="80" r="6.5" fill="#3b82f6" />
              <circle cx="176" cy="80" r="6.5" fill="#60a5fa" />
              <circle cx="192" cy="96" r="6.5" fill="#a78bfa" />
              {/* Joysticks */}
              <circle cx="106" cy="108" r="14" fill="#1e1e30" stroke="#4c4c6d" strokeWidth="2" />
              <circle cx="154" cy="108" r="14" fill="#1e1e30" stroke="#4c4c6d" strokeWidth="2" />
            </g>
          </svg>
        );

      case 'sunset-drive':
        return (
          <svg viewBox="0 0 640 360" className="h-full w-full" aria-label={alt} role="img">
            <defs>
              <linearGradient id={`sd-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#120d26" />
                <stop offset="55%" stopColor="#3b1d7a" />
                <stop offset="100%" stopColor="#090912" />
              </linearGradient>
              <linearGradient id={`sun-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#c4b5fd" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>
            <rect width="640" height="360" fill={`url(#sd-${uid})`} />
            <circle cx="320" cy="180" r="88" fill={`url(#sun-${uid})`} />
            <g fill="#120d26" fillOpacity="0.65">
              <rect x="220" y="176" width="200" height="6" />
              <rect x="220" y="196" width="200" height="8" />
              <rect x="220" y="218" width="200" height="10" />
            </g>
            <rect x="0" y="220" width="640" height="140" fill="#090914" />
            {/* Perspective horizon lines */}
            {Array.from({ length: 7 }).map((_, i) => (
              <line key={i} x1="0" y1={226 + i * i * 3.4} x2="640" y2={226 + i * i * 3.4} stroke="#8b5cf6" strokeOpacity={0.22 + i * 0.08} strokeWidth="1.2" />
            ))}
            {[-260, -170, -90, 0, 90, 170, 260].map((offset) => (
              <line key={offset} x1={320 + offset * 0.22} y1="220" x2={320 + offset * 2.1} y2="360" stroke="#3b82f6" strokeOpacity="0.32" strokeWidth="1.2" />
            ))}
          </svg>
        );

      case 'coffee-loop':
        return (
          <svg viewBox="0 0 640 360" className="h-full w-full" aria-label={alt} role="img">
            <defs>
              <linearGradient id={`cf-${uid}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0b0d1b" />
                <stop offset="60%" stopColor="#1b1838" />
                <stop offset="100%" stopColor="#0f2140" />
              </linearGradient>
            </defs>
            <rect width="640" height="360" fill={`url(#cf-${uid})`} />
            {/* Window rain streaks */}
            <g stroke="#93c5fd" strokeOpacity="0.22" strokeWidth="1.5">
              {[80, 126, 170, 215, 420, 468, 520, 560].map((x, idx) => (
                <line key={x} x1={x} y1={28 + (idx % 3) * 20} x2={x - 14} y2={140 + (idx % 2) * 35} />
              ))}
            </g>
            {/* Glowing desk lamp arc */}
            <circle cx="320" cy="180" r="126" fill={accentFrom} fillOpacity="0.18" />
            {/* Minimal mug & headphones */}
            <rect x="260" y="196" width="120" height="92" rx="18" fill="#171728" stroke="#a78bfa" strokeOpacity="0.5" strokeWidth="2" />
            <path d="M380 218 H402 A20 20 0 0 1 402 258 H380" fill="none" stroke="#a78bfa" strokeOpacity="0.5" strokeWidth="7" />
            {/* Gentle rising steam */}
            <path d="M294 176 Q284 152 296 130" fill="none" stroke="#c4b5fd" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
            <path d="M324 170 Q334 146 322 120" fill="none" stroke="#60a5fa" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
            <path d="M352 178 Q344 156 356 134" fill="none" stroke="#c4b5fd" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
            <rect x="120" y="288" width="400" height="4" rx="2" fill="#3b82f6" fillOpacity="0.35" />
          </svg>
        );

      case 'cosmic-wave':
      case 'sound-horizon':
        return (
          <svg viewBox="0 0 640 360" className="h-full w-full" aria-label={alt} role="img">
            <defs>
              <radialGradient id={`cw-${uid}`} cx="50%" cy="50%" r="60%">
                <stop offset="0%" stopColor={accentFrom} stopOpacity="0.55" />
                <stop offset="55%" stopColor={accentTo} stopOpacity="0.22" />
                <stop offset="100%" stopColor="#080812" />
              </radialGradient>
            </defs>
            <rect width="640" height="360" fill="#070710" />
            <rect width="640" height="360" fill={`url(#cw-${uid})`} />
            {Array.from({ length: 7 }).map((_, i) => (
              <path
                key={i}
                d={`M0 ${120 + i * 24} C160 ${60 + i * 28}, 480 ${230 - i * 16}, 640 ${128 + i * 20}`}
                fill="none"
                stroke={i % 2 === 0 ? '#a78bfa' : '#60a5fa'}
                strokeOpacity={0.2 + i * 0.08}
                strokeWidth="2"
              />
            ))}
            <circle cx="320" cy="180" r="46" fill="#0c0c18" stroke="#c4b5fd" strokeOpacity="0.45" strokeWidth="1.5" />
            <circle cx="320" cy="180" r="18" fill={accentTo} fillOpacity="0.7" />
          </svg>
        );

      case 'stage-beams':
        return (
          <svg viewBox="0 0 640 360" className="h-full w-full" aria-label={alt} role="img">
            <rect width="640" height="360" fill="#080810" />
            <polygon points="120,0 280,360 20,360" fill={accentFrom} fillOpacity="0.26" />
            <polygon points="320,0 440,360 200,360" fill="#c4b5fd" fillOpacity="0.16" />
            <polygon points="520,0 620,360 360,360" fill={accentTo} fillOpacity="0.26" />
            <rect x="80" y="292" width="480" height="3" fill="#a78bfa" fillOpacity="0.45" />
            <ellipse cx="320" cy="306" rx="190" ry="20" fill={accentFrom} fillOpacity="0.25" />
          </svg>
        );

      case 'retro-arc':
      case 'arcade-grid':
        return (
          <svg viewBox="0 0 640 360" className="h-full w-full" aria-label={alt} role="img">
            <defs>
              <linearGradient id={`ra-${uid}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#120c24" />
                <stop offset="100%" stopColor="#0a1630" />
              </linearGradient>
            </defs>
            <rect width="640" height="360" fill={`url(#ra-${uid})`} />
            <g transform="translate(150, 74)">
              {Array.from({ length: 4 }).map((_, r) =>
                Array.from({ length: 6 }).map((__, c) => {
                  const highlight = (r + c) % 4 === 0;
                  return (
                    <rect
                      key={`${r}-${c}`}
                      x={c * 58}
                      y={r * 54}
                      width="44"
                      height="40"
                      rx="9"
                      fill={highlight ? (c % 2 === 0 ? accentFrom : accentTo) : '#18182a'}
                      fillOpacity={highlight ? 0.85 : 0.72}
                      stroke="rgba(255,255,255,0.12)"
                      strokeWidth="1.2"
                    />
                  );
                })
              )}
            </g>
          </svg>
        );

      case 'cinema-reel':
        return (
          <svg viewBox="0 0 640 360" className="h-full w-full" aria-label={alt} role="img">
            <rect width="640" height="360" fill="#090912" />
            <circle cx="320" cy="180" r="142" fill={accentFrom} fillOpacity="0.18" />
            <rect x="130" y="96" width="380" height="168" rx="14" fill="#121220" stroke="#8b5cf6" strokeOpacity="0.4" strokeWidth="1.8" />
            {Array.from({ length: 8 }).map((_, i) => (
              <g key={i}>
                <rect x={148 + i * 44} y="108" width="22" height="14" rx="3" fill="#080810" />
                <rect x={148 + i * 44} y="238" width="22" height="14" rx="3" fill="#080810" />
              </g>
            ))}
            <polygon points="296,148 296,212 356,180" fill="#e0e7ff" fillOpacity="0.86" />
          </svg>
        );

      case 'fact-globe':
        return (
          <svg viewBox="0 0 640 360" className="h-full w-full" aria-label={alt} role="img">
            <rect width="640" height="360" fill="#080b18" />
            <circle cx="320" cy="180" r="130" fill={accentTo} fillOpacity="0.2" />
            <circle cx="320" cy="180" r="88" fill="#10152b" stroke="#60a5fa" strokeOpacity="0.55" strokeWidth="2" />
            <ellipse cx="320" cy="180" rx="88" ry="30" fill="none" stroke="#8b5cf6" strokeOpacity="0.55" strokeWidth="1.6" />
            <ellipse cx="320" cy="180" rx="38" ry="88" fill="none" stroke="#8b5cf6" strokeOpacity="0.55" strokeWidth="1.6" />
            <ellipse cx="320" cy="180" rx="148" ry="42" transform="rotate(-18 320 180)" fill="none" stroke="#c4b5fd" strokeOpacity="0.5" strokeWidth="1.8" />
            <circle cx="458" cy="134" r="8" fill="#c4b5fd" />
          </svg>
        );

      case 'comedy-mic':
        return (
          <svg viewBox="0 0 640 360" className="h-full w-full" aria-label={alt} role="img">
            <rect width="640" height="360" fill="#0c0916" />
            <polygon points="320,0 500,360 140,360" fill={accentFrom} fillOpacity="0.24" />
            <rect x="292" y="102" width="56" height="96" rx="28" fill="#1b192c" stroke="#c4b5fd" strokeOpacity="0.7" strokeWidth="2.5" />
            <line x1="292" y1="138" x2="348" y2="138" stroke="#60a5fa" strokeOpacity="0.4" strokeWidth="2" />
            <line x1="292" y1="158" x2="348" y2="158" stroke="#60a5fa" strokeOpacity="0.4" strokeWidth="2" />
            <path d="M276 168 A44 44 0 0 0 364 168" fill="none" stroke="#a78bfa" strokeOpacity="0.65" strokeWidth="3" />
            <line x1="320" y1="212" x2="320" y2="306" stroke="#c4b5fd" strokeOpacity="0.65" strokeWidth="5" strokeLinecap="round" />
            <ellipse cx="320" cy="306" rx="46" ry="8" fill="#1d1b30" />
          </svg>
        );

      default: {
        // Stylized minimal graphic icons for meme cards & extra variants
        return (
          <svg viewBox="0 0 480 280" className="h-full w-full" aria-label={alt} role="img">
            <defs>
              <linearGradient id={`mm-${uid}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={accentFrom} stopOpacity="0.32" />
                <stop offset="100%" stopColor={accentTo} stopOpacity="0.28" />
              </linearGradient>
            </defs>
            <rect width="480" height="280" fill="#0d0d17" />
            <rect width="480" height="280" fill={`url(#mm-${uid})`} />
            <circle cx="240" cy="140" r="88" fill="rgba(255,255,255,0.03)" stroke="rgba(196,181,253,0.22)" strokeWidth="1.5" />
            {variant === 'meme-wifi' && (
              <g fill="none" stroke="#e0e7ff" strokeWidth="6" strokeLinecap="round">
                <path d="M178 134 A88 88 0 0 1 302 134" strokeOpacity="0.32" />
                <path d="M198 158 A58 58 0 0 1 282 158" strokeOpacity="0.58" />
                <path d="M218 182 A30 30 0 0 1 262 182" strokeOpacity="0.9" />
                <circle cx="240" cy="204" r="7" fill="#a78bfa" stroke="none" />
              </g>
            )}
            {variant === 'meme-alarm' && (
              <g fill="none" stroke="#e0e7ff" strokeWidth="5" strokeLinecap="round">
                <circle cx="240" cy="148" r="52" strokeOpacity="0.82" />
                <line x1="240" y1="148" x2="240" y2="118" stroke="#a78bfa" />
                <line x1="240" y1="148" x2="262" y2="160" stroke="#60a5fa" />
                <line x1="186" y1="100" x2="208" y2="86" />
                <line x1="294" y1="100" x2="272" y2="86" />
              </g>
            )}
            {variant === 'meme-boss' && (
              <g fill="none" stroke="#e0e7ff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="240,80 288,168 192,168" strokeOpacity="0.8" />
                <rect x="164" y="190" width="152" height="14" rx="7" strokeOpacity="0.35" />
                <rect x="164" y="190" width="136" height="14" rx="7" fill="#a78bfa" stroke="none" />
              </g>
            )}
            {variant === 'meme-tabs' && (
              <g>
                <rect x="148" y="88" width="160" height="106" rx="12" fill="#18182a" stroke="#60a5fa" strokeOpacity="0.45" strokeWidth="2" />
                <rect x="164" y="102" width="160" height="106" rx="12" fill="#1a1a2e" stroke="#8b5cf6" strokeOpacity="0.6" strokeWidth="2" />
                <rect x="180" y="116" width="160" height="106" rx="12" fill="#11111f" stroke="#e0e7ff" strokeOpacity="0.6" strokeWidth="2" />
                <rect x="196" y="132" width="44" height="8" rx="4" fill="#a78bfa" />
                <rect x="248" y="132" width="44" height="8" rx="4" fill="#3b82f6" fillOpacity="0.6" />
              </g>
            )}
            {variant === 'meme-movie' && (
              <g fill="none" stroke="#e0e7ff" strokeWidth="5">
                <rect x="158" y="96" width="164" height="96" rx="14" strokeOpacity="0.8" />
                <polygon points="228,124 228,164 264,144" fill="#a78bfa" stroke="none" />
              </g>
            )}
            {variant === 'meme-snack' && (
              <g fill="none" stroke="#e0e7ff" strokeWidth="5" strokeLinecap="round">
                <rect x="196" y="92" width="88" height="106" rx="12" strokeOpacity="0.8" />
                <path d="M168 122 Q154 140 168 158" stroke="#60a5fa" />
                <path d="M312 122 Q326 140 312 158" stroke="#a78bfa" />
              </g>
            )}
            {variant === 'meme-battery' && (
              <g>
                <rect x="166" y="108" width="136" height="68" rx="12" fill="none" stroke="#e0e7ff" strokeOpacity="0.82" strokeWidth="5" />
                <rect x="308" y="128" width="12" height="28" rx="4" fill="#e0e7ff" fillOpacity="0.7" />
                <rect x="180" y="122" width="32" height="40" rx="6" fill="#a78bfa" />
              </g>
            )}
            {variant === 'meme-playlist' && (
              <g fill="none" stroke="#e0e7ff" strokeWidth="5" strokeLinecap="round">
                <path d="M172 118 H230 L270 166 H308" stroke="#a78bfa" />
                <path d="M172 166 H230 L270 118 H308" stroke="#60a5fa" />
              </g>
            )}
            {variant === 'meme-patch' && (
              <g>
                <rect x="150" y="124" width="180" height="24" rx="12" fill="#18182a" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
                <rect x="154" y="128" width="124" height="16" rx="8" fill="#8b5cf6" />
                <rect x="192" y="164" width="96" height="8" rx="4" fill="#60a5fa" fillOpacity="0.5" />
              </g>
            )}
            {variant === 'meme-group' && (
              <g>
                <rect x="156" y="96" width="118" height="42" rx="14" fill="#1c1c30" stroke="#8b5cf6" strokeOpacity="0.7" strokeWidth="2" />
                <rect x="206" y="150" width="118" height="42" rx="14" fill="#1a2138" stroke="#3b82f6" strokeOpacity="0.7" strokeWidth="2" />
                <circle cx="192" cy="117" r="5" fill="#c4b5fd" />
                <circle cx="212" cy="117" r="5" fill="#c4b5fd" />
                <circle cx="232" cy="117" r="5" fill="#c4b5fd" />
              </g>
            )}
            {(variant === 'forest-signal' || variant === 'neon-rain') && (
              <g fill="none" stroke="#a78bfa" strokeWidth="3">
                <circle cx="240" cy="140" r="40" />
                <circle cx="240" cy="140" r="72" strokeOpacity="0.45" />
              </g>
            )}
          </svg>
        );
      }
    }
  };

  return (
    <div
      className={`relative overflow-hidden bg-[#0c0c16] ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle at 20% 20%, ${accentFrom}28, transparent 55%), radial-gradient(circle at 80% 80%, ${accentTo}24, transparent 55%)`,
      }}
    >
      {renderIllustration()}
    </div>
  );
};
