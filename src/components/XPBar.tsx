import { levelProgress } from '../lib/xp';

interface XPBarProps {
  xp: number;
  accent: string;
  /** Larger styling for the top-level overall bar. */
  size?: 'sm' | 'lg';
}

export function XPBar({ xp, accent, size = 'sm' }: XPBarProps) {
  const { level, intoLevel, levelSpan, ratio } = levelProgress(xp);
  const pct = Math.round(ratio * 100);
  const big = size === 'lg';

  return (
    <div className="w-full">
      <div
        className={`flex items-baseline justify-between ${
          big ? 'mb-2' : 'mb-1.5'
        }`}
      >
        <span
          className={`stat font-semibold ${big ? 'text-sm' : 'text-xs'}`}
          style={{ color: accent }}
        >
          LVL {level}
        </span>
        <span className={`stat text-muted ${big ? 'text-xs' : 'text-[10px]'}`}>
          {intoLevel} / {levelSpan} XP
        </span>
      </div>
      <div
        className={`w-full overflow-hidden rounded-full bg-black/40 ${
          big ? 'h-2.5' : 'h-1.5'
        }`}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
      >
        <div
          className="h-full rounded-full transition-[width] duration-500 ease-out"
          style={{
            width: `${pct}%`,
            backgroundColor: accent,
            boxShadow: `0 0 12px ${accent}66`,
          }}
        />
      </div>
    </div>
  );
}
