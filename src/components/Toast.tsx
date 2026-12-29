import React from 'react';
import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 animate-vybz-in pointer-events-none"
    >
      <div className="vybz-glass flex items-center gap-2.5 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-white shadow-2xl shadow-black/50">
        <Check className="h-4 w-4 text-[#a78bfa] shrink-0" aria-hidden="true" />
        <span className="whitespace-nowrap">{message}</span>
      </div>
    </div>
  );
};
