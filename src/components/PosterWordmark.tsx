import { useMemo } from 'react';

interface GlyphDef {
  w: number;
  d: string;
  /** Optional extra vertical offset above baseline (e.g. acute accent on Ú) */
  hasAcute?: boolean;
  acuteD?: string;
}

/**
 * Custom ultra-bold, hyper-tight poster slab glyphs inspired by
 * daring Swiss/Dutch theater & festival posters: thick strokes,
 * razor-tiny negative counters, and near-zero sidebearings.
 * Coordinate system: y ∈ [0, 100] (baseline = 100, cap = 0).
 */
const GLYPHS: Record<string, GlyphDef> = {
  A: {
    w: 58,
    d: 'M12 0 H46 L58 100 H36 L35 74 H23 L22 100 H0 Z M24 22 H34 L35 52 H23 Z',
  },
  C: {
    w: 56,
    d: 'M0 16 Q0 0 16 0 H44 Q56 0 56 14 V36 H34 V24 H22 V76 H34 V64 H56 V86 Q56 100 44 100 H16 Q0 100 0 84 Z',
  },
  D: {
    w: 58,
    d: 'M0 0 H38 Q58 0 58 20 V80 Q58 100 38 100 H0 Z M22 24 H36 V76 H22 Z',
  },
  E: {
    w: 52,
    d: 'M0 0 H52 V24 H22 V38 H46 V60 H22 V76 H52 V100 H0 Z',
  },
  G: {
    w: 58,
    d: 'M0 16 Q0 0 16 0 H44 Q58 0 58 14 V34 H36 V24 H22 V76 H36 V62 H28 V42 H58 V86 Q58 100 44 100 H16 Q0 100 0 84 Z',
  },
  I: {
    w: 24,
    d: 'M0 0 H24 V100 H0 Z',
  },
  K: {
    w: 58,
    d: 'M0 0 H22 V36 L38 0 H58 L38 48 L58 100 H37 L22 61 V100 H0 Z',
  },
  L: {
    w: 50,
    d: 'M0 0 H24 V74 H50 V100 H0 Z',
  },
  M: {
    w: 76,
    d: 'M0 0 H23 L38 44 L53 0 H76 V100 H54 V50 L43 82 H33 L22 50 V100 H0 Z',
  },
  N: {
    w: 60,
    d: 'M0 0 H21 L39 54 V0 H60 V100 H39 L21 46 V100 H0 Z',
  },
  O: {
    w: 58,
    d: 'M0 18 Q0 0 18 0 H40 Q58 0 58 18 V82 Q58 100 40 100 H18 Q0 100 0 82 Z M22 24 H36 V76 H22 Z',
  },
  P: {
    w: 56,
    d: 'M0 0 H42 Q56 0 56 16 V44 Q56 60 42 60 H22 V100 H0 Z M22 20 H35 V40 H22 Z',
  },
  R: {
    w: 58,
    d: 'M0 0 H44 Q58 0 58 16 V36 Q58 50 45 53 L58 100 H35 L24 62 H22 V100 H0 Z M22 20 H35 V40 H22 Z',
  },
  S: {
    w: 56,
    d: 'M0 16 Q0 0 16 0 H44 Q56 0 56 14 V32 H34 V22 H22 V36 H42 Q56 36 56 52 V84 Q56 100 40 100 H14 Q0 100 0 86 V66 H22 V78 H34 V60 H14 Q0 60 0 44 Z',
  },
  T: {
    w: 54,
    d: 'M0 0 H54 V26 H38 V100 H16 V26 H0 Z',
  },
  U: {
    w: 58,
    d: 'M0 0 H22 V74 H36 V0 H58 V84 Q58 100 42 100 H16 Q0 100 0 84 Z',
  },
  Ú: {
    w: 58,
    hasAcute: true,
    d: 'M0 0 H22 V74 H36 V0 H58 V84 Q58 100 42 100 H16 Q0 100 0 84 Z',
    acuteD: 'M18 -5 H37 L53 -25 H31 Z',
  },
  '.': {
    w: 24,
    d: 'M0 74 H24 V100 H0 Z',
  },
  '0': {
    w: 54,
    d: 'M0 18 Q0 0 18 0 H36 Q54 0 54 18 V82 Q54 100 36 100 H18 Q0 100 0 82 Z M20 22 H34 V78 H20 Z',
  },
  '1': {
    w: 44,
    d: 'M2 14 L22 0 H36 V78 H44 V100 H0 V78 H14 V24 H2 Z',
  },
  '2': {
    w: 54,
    d: 'M0 16 Q0 0 16 0 H38 Q54 0 54 16 V44 Q54 58 38 60 L24 62 V76 H54 V100 H0 V58 Q0 42 18 40 L32 38 V22 H20 V34 H0 Z',
  },
  '3': {
    w: 54,
    d: 'M0 0 H40 Q54 0 54 14 V38 Q54 47 46 50 Q54 53 54 62 V86 Q54 100 40 100 H0 V76 H32 V60 H14 V40 H32 V24 H0 Z',
  },
  '4': {
    w: 54,
    d: 'M0 0 H22 V44 H32 V0 H54 V100 H32 V68 H0 Z',
  },
  '5': {
    w: 54,
    d: 'M0 0 H52 V24 H22 V38 H38 Q54 38 54 54 V84 Q54 100 38 100 H0 V76 H32 V60 H0 Z',
  },
  '6': {
    w: 54,
    d: 'M0 18 Q0 0 18 0 H52 V24 H22 V38 H38 Q54 38 54 54 V82 Q54 100 36 100 H18 Q0 100 0 82 Z M22 60 H32 V78 H22 Z',
  },
  '7': {
    w: 54,
    d: 'M0 0 H54 V24 L30 100 H6 L30 24 H0 Z',
  },
  '8': {
    w: 54,
    d: 'M0 16 Q0 0 16 0 H38 Q54 0 54 16 V38 Q54 47 46 50 Q54 53 54 62 V84 Q54 100 38 100 H16 Q0 100 0 84 V62 Q0 53 8 50 Q0 47 0 38 Z M20 20 H34 V38 H20 Z M20 62 H34 V80 H20 Z',
  },
  '9': {
    w: 54,
    d: 'M0 18 Q0 0 18 0 H36 Q54 0 54 18 V82 Q54 100 36 100 H2 V76 H32 V60 H16 Q0 60 0 44 Z M22 22 H32 V38 H22 Z',
  },
};

export interface PosterWordmarkProps {
  text: string;
  fill: string;
  /** Optional per-character color overrides (by index) for daring chromatic pop */
  accentColors?: Record<number, string>;
  /** Inter-letter gap in glyph units (default 4 — razor tight) */
  gap?: number;
  /** Custom vertical scale factors per character index for playful graphic rhythm */
  rhythm?: number[];
  /** Custom horizontal width multipliers per character index */
  widthScale?: number[];
  /** Stretch to fill box completely (poster distortion) vs preserve proportions */
  stretch?: boolean;
  /** Optional chicha-poster contour stroke behind glyph fill */
  strokeColor?: string;
  /** Stroke thickness in glyph units (paintOrder keeps fill razor clean) */
  strokeWidth?: number;
  /** Optional hard diagonal shadow offset in glyph units (chicha silkscreen feel) */
  shadowOffset?: number;
  className?: string;
  ariaLabel?: string;
  ariaHidden?: boolean;
}

export function PosterWordmark({
  text,
  fill,
  accentColors,
  gap = 4,
  rhythm,
  widthScale,
  stretch = true,
  strokeColor,
  strokeWidth = 7,
  shadowOffset = 0,
  className = 'w-full h-full block select-none',
  ariaLabel,
  ariaHidden,
}: PosterWordmarkProps) {
  const layout = useMemo(() => {
    const chars = Array.from(text.toUpperCase());
    let x = 0;
    let hasAcute = false;

    const items = chars.map((ch, idx) => {
      const glyph = GLYPHS[ch] ?? GLYPHS['.'];
      const sx = widthScale?.[idx] ?? 1;
      const sy = rhythm?.[idx] ?? 1;
      const advance = glyph.w * sx;
      const posX = x;
      x += advance + (idx < chars.length - 1 ? gap : 0);
      if (glyph.hasAcute) hasAcute = true;

      // Anchor glyphs dynamically along the bottom/center for poster energy
      const translateY = (1 - sy) * 100;

      return {
        ch,
        idx,
        glyph,
        posX,
        sx,
        sy,
        translateY,
        color: accentColors?.[idx] ?? fill,
      };
    });

    const maxRhythm = rhythm ? Math.max(...rhythm, 1) : 1;
    const strokePad = strokeColor ? Math.ceil(strokeWidth / 2) + 1 : 0;
    const topPad = (hasAcute ? 27 : Math.max(0, (maxRhythm - 1) * 100)) + strokePad;
    const totalW = Math.max(x, 1) + strokePad * 2 + shadowOffset;
    const totalH = 100 + topPad + strokePad + shadowOffset;

    return { items, totalW, totalH, topPad, strokePad };
  }, [text, fill, accentColors, gap, rhythm, widthScale, strokeColor, strokeWidth, shadowOffset]);

  return (
    <svg
      viewBox={`${-layout.strokePad} ${-layout.topPad} ${layout.totalW} ${layout.totalH}`}
      preserveAspectRatio={stretch ? 'none' : 'xMidYMid meet'}
      className={className}
      role={ariaHidden ? undefined : 'img'}
      aria-label={ariaHidden ? undefined : ariaLabel ?? text}
      aria-hidden={ariaHidden}
    >
      {layout.items.map((item) => (
        <g
          key={`${item.ch}-${item.idx}`}
          transform={`translate(${item.posX}, ${item.translateY}) scale(${item.sx}, ${item.sy})`}
        >
          {strokeColor && shadowOffset > 0 && (
            <>
              {Array.from({ length: Math.max(1, Math.round(shadowOffset)) }, (_, step) => {
                const offset = ((step + 1) / Math.max(1, Math.round(shadowOffset))) * shadowOffset;
                return (
                  <g key={step} transform={`translate(${offset}, ${offset})`}>
                    <path
                      d={item.glyph.d}
                      fill={strokeColor}
                      fillRule="evenodd"
                      stroke={strokeColor}
                      strokeWidth={strokeWidth}
                      strokeLinejoin="round"
                    />
                    {item.glyph.acuteD && (
                      <path
                        d={item.glyph.acuteD}
                        fill={strokeColor}
                        stroke={strokeColor}
                        strokeWidth={strokeWidth}
                        strokeLinejoin="round"
                      />
                    )}
                  </g>
                );
              })}
            </>
          )}
          <path
            d={item.glyph.d}
            fill={item.color}
            fillRule="evenodd"
            stroke={strokeColor}
            strokeWidth={strokeColor ? strokeWidth : undefined}
            strokeLinejoin="round"
            style={strokeColor ? { paintOrder: 'stroke fill' } : undefined}
          />
          {item.glyph.acuteD && (
            <path
              d={item.glyph.acuteD}
              fill={item.color}
              stroke={strokeColor}
              strokeWidth={strokeColor ? strokeWidth : undefined}
              strokeLinejoin="round"
              style={strokeColor ? { paintOrder: 'stroke fill' } : undefined}
            />
          )}
        </g>
      ))}
    </svg>
  );
}
