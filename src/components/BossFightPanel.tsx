import type { BossFight } from '../types';
import { AddItemForm } from './AddItemForm';

const BOSS_ACCENT = '#F472B6';

interface BossFightPanelProps {
  bossFights: BossFight[];
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  onAdd: (label: string, xp: number) => void;
}

export function BossFightPanel({
  bossFights,
  onToggle,
  onRemove,
  onAdd,
}: BossFightPanelProps) {
  const cleared = bossFights.filter((b) => b.done).length;

  return (
    <section className="panel bg-panelraised p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span aria-hidden className="text-lg">
            👹
          </span>
          <h2 className="text-base font-semibold text-ink">Weekly Boss Fights</h2>
        </div>
        <span className="stat text-[11px] text-muted">
          {cleared}/{bossFights.length} CLEARED
        </span>
      </div>

      <ul className="mb-3 space-y-2">
        {bossFights.length === 0 && (
          <li className="rounded-lg border border-dashed border-line px-3 py-2 text-xs text-muted">
            No boss fights this week — add a milestone below.
          </li>
        )}
        {bossFights.map((b) => (
          <li
            key={b.id}
            className="group flex items-center gap-3 rounded-lg border px-3 py-2.5"
            style={{
              borderColor: b.done ? `${BOSS_ACCENT}66` : '#232A36',
              backgroundColor: b.done ? `${BOSS_ACCENT}12` : 'rgba(10,13,18,0.6)',
            }}
          >
            <button
              onClick={() => onToggle(b.id)}
              role="checkbox"
              aria-checked={b.done}
              aria-label={`Toggle ${b.label}`}
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors"
              style={{
                borderColor: b.done ? BOSS_ACCENT : '#232A36',
                backgroundColor: b.done ? BOSS_ACCENT : 'transparent',
              }}
            >
              {b.done && (
                <svg viewBox="0 0 12 12" className="h-3 w-3 text-base" fill="none">
                  <path
                    d="M2.5 6.5L5 9L9.5 3.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
            <span
              className={`flex-1 text-sm ${
                b.done ? 'text-muted line-through' : 'text-ink'
              }`}
            >
              {b.label}
            </span>
            <span
              className="stat text-xs font-semibold"
              style={{ color: BOSS_ACCENT }}
            >
              +{b.xp}
            </span>
            <button
              onClick={() => onRemove(b.id)}
              aria-label={`Remove ${b.label}`}
              className="text-muted/50 opacity-0 transition-opacity hover:text-rose-400 focus:opacity-100 group-hover:opacity-100"
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none">
                <path
                  d="M4 4l8 8M12 4l-8 8"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </li>
        ))}
      </ul>

      <AddItemForm
        accent={BOSS_ACCENT}
        placeholder="New boss fight / milestone…"
        defaultXp={150}
        onAdd={onAdd}
      />
    </section>
  );
}
