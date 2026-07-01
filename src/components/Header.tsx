import { levelProgress } from '../lib/xp';
import { XPBar } from './XPBar';

interface HeaderProps {
  overallXp: number;
}

export function Header({ overallXp }: HeaderProps) {
  const { level } = levelProgress(overallXp);

  return (
    <header className="panel bg-panelraised p-5 sm:p-6">
      <div className="flex items-center gap-4 sm:gap-5">
        <div
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-line bg-base sm:h-20 sm:w-20"
          style={{ boxShadow: '0 0 24px rgba(56,189,248,0.25)' }}
        >
          <span className="stat text-2xl font-bold text-ink sm:text-3xl">
            {level}
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span aria-hidden className="text-lg">
              ⚔️
            </span>
            <h1 className="truncate text-xl font-bold tracking-tight sm:text-2xl">
              Life OS
            </h1>
          </div>
          <p className="stat mb-3 text-xs text-muted">
            CHARACTER LEVEL {level} · {overallXp.toLocaleString()} TOTAL XP
          </p>
          <XPBar xp={overallXp} accent="#38BDF8" size="lg" />
        </div>
      </div>
    </header>
  );
}
