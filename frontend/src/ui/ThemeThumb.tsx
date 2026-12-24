import type { ReactNode } from 'react';

export const THEME_IDS = ['minimal', 'dark', 'colorful', 'professional', 'glass'] as const;

const lines = (x: number, y: number, widths: number[], fill: string, gap = 7) =>
  widths.map((width, index) => <rect key={index} x={x} y={y + index * gap} width={width} height="3" fill={fill} />);

/** Croquis de chaque style de portfolio : sa mise en page et ses couleurs, sans le texte. */
const SKETCHES: Record<string, ReactNode> = {
  minimal: (
    <>
      <path d="M0 0h120v84H0z" fill="#fff" />
      <path d="M10 12h62v9H10zM10 24h40v9H10z" fill="#1b1a18" />
      {lines(10, 44, [30, 24, 28], '#a19c92')}
      {lines(56, 44, [54, 50, 54, 38], '#1b1a18')}
    </>
  ),
  dark: (
    <>
      <path d="M0 0h120v84H0z" fill="#0f1c2e" />
      <path d="M10 14h70v13H10z" fill="#f2efe6" />
      <path d="M10 40h46v32H10zM62 40h48v32H62z" fill="#1c3049" />
      <path d="M10 40h46v3H10zM62 40h48v3H62z" fill="#f3b63f" />
      {lines(15, 50, [30, 22], '#8fa6c4')}
      {lines(67, 50, [34, 26], '#8fa6c4')}
    </>
  ),
  colorful: (
    <>
      <path d="M0 0h72v50H0z" fill="#f04e2f" />
      <path d="M72 0h48v50H72z" fill="#ffcf33" />
      <path d="M0 50h48v34H0z" fill="#0f7a5c" />
      <path d="M48 50h72v34H48z" fill="#f7efe0" />
      <path d="M8 12h50v10H8zM8 26h34v10H8z" fill="#fff" />
      <circle cx="96" cy="25" r="14" fill="#1d1a2b" />
      {lines(56, 60, [52, 40], '#1d1a2b')}
    </>
  ),
  professional: (
    <>
      <path d="M0 0h120v84H0z" fill="#fff" />
      <path d="M0 0h36v84H0z" fill="#17324d" />
      <circle cx="18" cy="18" r="9" fill="#dfe7ef" />
      {lines(8, 38, [20, 16, 20, 12], '#8fa9c2')}
      {lines(46, 14, [44], '#17324d')}
      {lines(46, 26, [62, 58, 40], '#aab4bf')}
      {lines(46, 52, [32], '#17324d')}
      {lines(46, 62, [62, 50], '#aab4bf')}
    </>
  ),
  glass: (
    <>
      <path d="M0 0h120v84H0z" fill="#0c5a63" />
      <path d="M0 0h52L20 84H0z" fill="#e58a3c" />
      <path d="M52 0h68v30L36 42z" fill="#12808a" />
      <path d="M120 30v54H76z" fill="#e9c15b" />
      <rect x="16" y="16" width="88" height="52" rx="3" fill="#fff" opacity="0.82" />
      {lines(24, 26, [46], '#0b2f35', 7)}
      {lines(24, 38, [68, 60, 44], '#4a7076')}
    </>
  ),
};

export function ThemeThumb({ id }: { id: string }) {
  return (
    <svg className="themethumb" viewBox="0 0 120 84" aria-hidden="true">
      {SKETCHES[id]}
    </svg>
  );
}
