import type { Quest } from '../types';
import { AddItemForm } from './AddItemForm';

interface QuestListProps {
  quests: Quest[];
  accent: string;
  onToggle: (questId: string) => void;
  onRemove: (questId: string) => void;
  onAdd: (label: string, xp: number) => void;
}

export function QuestList({
  quests,
  accent,
  onToggle,
  onRemove,
  onAdd,
}: QuestListProps) {
  return (
    <div className="space-y-2">
      <ul className="space-y-1.5">
        {quests.length === 0 && (
          <li className="rounded-lg border border-dashed border-line px-3 py-2 text-xs text-muted">
            No quests yet — add one below.
          </li>
        )}
        {quests.map((q) => (
          <li
            key={q.id}
            className="group flex items-center gap-3 rounded-lg border border-line bg-base/60 px-3 py-2"
          >
            <button
              onClick={() => onToggle(q.id)}
              role="checkbox"
              aria-checked={q.done}
              aria-label={`Toggle ${q.label}`}
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors"
              style={{
                borderColor: q.done ? accent : '#232A36',
                backgroundColor: q.done ? accent : 'transparent',
              }}
            >
              {q.done && (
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
                q.done ? 'text-muted line-through' : 'text-ink'
              }`}
            >
              {q.label}
            </span>
            <span className="stat text-xs text-muted">+{q.xp}</span>
            <button
              onClick={() => onRemove(q.id)}
              aria-label={`Remove ${q.label}`}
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
        accent={accent}
        placeholder="New daily quest…"
        defaultXp={15}
        onAdd={onAdd}
      />
    </div>
  );
}
