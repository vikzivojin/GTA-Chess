import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface ThemeContextType {
  primaryColor: string;
  setPrimaryColor: (color: string) => void;
  presetColors: { label: string; value: string }[];
}

const PRESET_COLORS = [
  { label: 'Royal Blue',   value: '#1a4fa0' },
  { label: 'Deep Teal',    value: '#0d7a72' },
  { label: 'Forest',       value: '#1a6b3a' },
  { label: 'Burgundy',     value: '#8b1a3a' },
  { label: 'Slate',        value: '#2d4a6e' },
  { label: 'Indigo',       value: '#3730a3' },
  { label: 'Amber',        value: '#b45309' },
  { label: 'Charcoal',     value: '#2d2d2d' },
];

const ThemeContext = createContext<ThemeContextType>({
  primaryColor: '#1a4fa0',
  setPrimaryColor: () => {},
  presetColors: PRESET_COLORS,
});

function hexToRgb(hex: string) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) }
    : null;
}

function lighten(hex: string, amount: number): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  const r = Math.min(255, rgb.r + Math.round((255 - rgb.r) * amount));
  const g = Math.min(255, rgb.g + Math.round((255 - rgb.g) * amount));
  const b = Math.min(255, rgb.b + Math.round((255 - rgb.b) * amount));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

function darken(hex: string, amount: number): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  const r = Math.max(0, rgb.r - Math.round(rgb.r * amount));
  const g = Math.max(0, rgb.g - Math.round(rgb.g * amount));
  const b = Math.max(0, rgb.b - Math.round(rgb.b * amount));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

function hexToRgba(hex: string, alpha: number): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [primaryColor, setPrimaryColorState] = useState('#1a4fa0');

  const applyTheme = (color: string) => {
    const root = document.documentElement;
    root.style.setProperty('--color-primary',       color);
    root.style.setProperty('--color-primary-light',  lighten(color, 0.9));
    root.style.setProperty('--color-primary-dark',   darken(color, 0.2));
    root.style.setProperty('--color-primary-mid',    lighten(color, 0.6));
    root.style.setProperty('--color-primary-alpha',  hexToRgba(color, 0.12));
    root.style.setProperty('--color-primary-glow',   hexToRgba(color, 0.28));
  };

  const setPrimaryColor = (color: string) => {
    setPrimaryColorState(color);
    applyTheme(color);
    localStorage.setItem('gtachess-theme', color);
  };

  useEffect(() => {
    const saved = localStorage.getItem('gtachess-theme');
    const initial = saved || '#1a4fa0';
    setPrimaryColorState(initial);
    applyTheme(initial);
  }, []);

  return (
    <ThemeContext.Provider value={{ primaryColor, setPrimaryColor, presetColors: PRESET_COLORS }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
