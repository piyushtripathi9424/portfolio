import { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface AsciiFlameProps {
  variant?: 'altar' | 'compact';
  className?: string;
}

interface ColorSpan {
  text: string;
  color: string;
}

const CHAR_RAMP = ' .,:;+*#%@';

const HEAT_COLORS = [
  '#20232D',
  '#343846',
  '#8D7547',
  '#C6A15B',
  '#C46A35',
  '#E5954A',
  '#E8E3D8',
] as const;

function createFireGrid(cols: number, rows: number, tick: number, seedOffset: number): number[][] {
  const grid: number[][] = Array.from({ length: rows }, () => Array<number>(cols).fill(0));
  const center = (cols - 1) / 2;

  for (let y = 0; y < rows; y++) {
    const heightRatio = y / Math.max(1, rows - 1);
    const rowArr = grid[y]!;

    for (let x = 0; x < cols; x++) {
      const distNorm = Math.abs(x - center) / (cols * 0.42);
      const coneMask = Math.max(0, 1 - distNorm * (1.75 - heightRatio * 0.85));

      const w1 = Math.sin(x * 0.5 + tick * 0.22 + y * 0.38 + seedOffset);
      const w2 = Math.cos(x * 0.85 - tick * 0.34 + y * 0.58);
      const w3 = Math.sin((x + y) * 0.29 + tick * 0.16);
      const turbulence = (w1 * 0.5 + w2 * 0.32 + w3 * 0.18 + 1) * 0.5;

      const baseBoost = Math.pow(heightRatio, 1.45);
      const sparkTip =
        heightRatio < 0.4 && turbulence > 0.76 && distNorm < 0.45 ? (turbulence - 0.74) * 1.45 : 0;

      const heat = Math.max(
        0,
        Math.min(1, coneMask * (baseBoost * 0.82 + turbulence * 0.45 * heightRatio) + sparkTip),
      );
      rowArr[x] = heat;
    }
  }

  return grid;
}

function renderLines(
  cols: number,
  rows: number,
  tick: number,
  seedOffset: number,
): ColorSpan[][] {
  const grid = createFireGrid(cols, rows, tick, seedOffset);

  return grid.map((row) => {
    const spans: ColorSpan[] = [];
    let currentColor = '';
    let buffer = '';

    for (let x = 0; x < cols; x++) {
      const heat = row[x] ?? 0;
      const charIdx = Math.min(CHAR_RAMP.length - 1, Math.floor(heat * CHAR_RAMP.length));
      const colorIdx = Math.min(HEAT_COLORS.length - 1, Math.floor(heat * HEAT_COLORS.length));
      const ch = heat < 0.1 ? ' ' : (CHAR_RAMP[charIdx] ?? ' ');
      const col = HEAT_COLORS[colorIdx] ?? HEAT_COLORS[0];

      if (col === currentColor) {
        buffer += ch;
      } else {
        if (buffer) spans.push({ text: buffer, color: currentColor });
        currentColor = col;
        buffer = ch;
      }
    }
    if (buffer) spans.push({ text: buffer, color: currentColor });
    return spans;
  });
}

export function AsciiFlame({ variant = 'altar', className = '' }: AsciiFlameProps) {
  const containerRef = useRef<HTMLPreElement>(null);
  const reducedMotion = useReducedMotion();
  const [tick, setTick] = useState(0);

  const dims = useMemo(() => {
    if (variant === 'compact') return { cols: 22, rows: 5, intervalMs: 110 };
    return { cols: 28, rows: 8, intervalMs: 85 };
  }, [variant]);

  useEffect(() => {
    if (reducedMotion) return;
    const el = containerRef.current;
    if (!el) return;

    let visible = true;
    let docVisible = !document.hidden;
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    observer.observe(el);

    const onVis = () => {
      docVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVis);

    const timer = window.setInterval(() => {
      if (visible && docVisible) {
        setTick((t) => (t + 1) % 10000);
      }
    }, dims.intervalMs);

    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [dims.intervalMs, reducedMotion]);

  const lines = useMemo(
    () => renderLines(dims.cols, dims.rows, reducedMotion ? 12 : tick, variant === 'altar' ? 1.8 : 0.4),
    [dims.cols, dims.rows, reducedMotion, tick, variant],
  );

  return (
    <pre
      ref={containerRef}
      aria-hidden="true"
      className={`overflow-hidden whitespace-pre font-mono tracking-normal select-none ${
        variant === 'compact'
          ? 'text-[10px] leading-[12px]'
          : 'text-[11px] leading-[13px] sm:text-xs sm:leading-[14px]'
      } ${className}`}
    >
      {lines.map((rowSpans, rowIdx) => (
        <span key={rowIdx} className="block">
          {rowSpans.map((seg, segIdx) => (
            <span key={segIdx} style={{ color: seg.color }}>
              {seg.text}
            </span>
          ))}
        </span>
      ))}
    </pre>
  );
}
