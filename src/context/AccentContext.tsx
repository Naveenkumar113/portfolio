import React, { createContext, useContext, useState, useEffect } from 'react';

export interface AccentColor {
  id: string;
  name: string;
  hex: string;
  ink: string;
  glow: string;
}

export const ACCENT_COLORS: AccentColor[] = [
  {
    id: 'orange',
    name: 'Vibrant Orange',
    hex: '#f6570a',
    ink: '#090401',
    glow: 'rgba(246, 87, 10, 0.4)',
  },
  {
    id: 'lime',
    name: 'Neon Lime',
    hex: '#c6f432',
    ink: '#0a1200',
    glow: 'rgba(198, 244, 50, 0.4)',
  },
  {
    id: 'sky',
    name: 'Electric Sky',
    hex: '#5ccbff',
    ink: '#001018',
    glow: 'rgba(92, 203, 255, 0.4)',
  },
  {
    id: 'violet',
    name: 'Violet',
    hex: '#a78bfa',
    ink: '#0e051a',
    glow: 'rgba(167, 139, 250, 0.4)',
  },
  {
    id: 'coral',
    name: 'Coral',
    hex: '#ff7a59',
    ink: '#180500',
    glow: 'rgba(255, 122, 89, 0.4)',
  },
];

interface AccentContextType {
  accent: AccentColor;
  setAccentById: (id: string) => void;
  setAccentColor: (color: AccentColor) => void;
  accentColors: AccentColor[];
}

const AccentContext = createContext<AccentContextType>({
  accent: ACCENT_COLORS[0],
  setAccentById: () => {},
  setAccentColor: () => {},
  accentColors: ACCENT_COLORS,
});

export function AccentProvider({ children }: { children: React.ReactNode }) {
  const [accent, setAccent] = useState<AccentColor>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ns_accent_id');
      const found = ACCENT_COLORS.find((c) => c.id === saved);
      if (found) return found;
    }
    return ACCENT_COLORS[0];
  });

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.style.setProperty('--accent-color', accent.hex);
      document.documentElement.style.setProperty('--accent-glow', accent.glow);
      document.documentElement.style.setProperty('--accent-ink', accent.ink);
      localStorage.setItem('ns_accent_id', accent.id);
    }
  }, [accent]);

  const setAccentById = (id: string) => {
    const found = ACCENT_COLORS.find((c) => c.id === id);
    if (found) setAccent(found);
  };

  return (
    <AccentContext.Provider
      value={{
        accent,
        setAccentById,
        setAccentColor: setAccent,
        accentColors: ACCENT_COLORS,
      }}
    >
      {children}
    </AccentContext.Provider>
  );
}

export function useAccent() {
  return useContext(AccentContext);
}
