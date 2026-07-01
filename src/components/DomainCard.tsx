import type { Domain } from '../types';
import { isDomainComplete } from '../lib/streak';
import { XPBar } from './XPBar';
import { QuestList } from './QuestList';

interface DomainCardProps {
  domain: Domain;
  onToggleQuest: (domainId: string, questId: string) => void;
  onRemoveQuest: (domainId: string, questId: string) => void;
  onAddQuest: (domainId: string, label: string, xp: number) => void;
}

export function DomainCard({
  domain,
  onToggleQuest,
  onRemoveQuest,
  onAddQuest,
}: DomainCardProps) {
  const complete = isDomainComplete(domain);
  const doneCount = domain.quests.filter((q) => q.done).length;

  return (
    <section
      className="panel flex flex-col gap-4 p-4 sm:p-5"
      style={{
        borderColor: complete ? `${domain.accent}80` : undefined,
        boxShadow: complete ? `0 0 20px ${domain.accent}22` : undefined,
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: domain.accent, boxShadow: `0 0 8px ${domain.accent}` }}
            />
            <h2 className="truncate text-base font-semibold text-ink">
              {domain.name}
            </h2>
          </div>
          <p className="stat mt-0.5 text-[11px] text-muted">
            {doneCount}/{domain.quests.length} QUESTS ·{' '}
            {domain.xp.toLocaleString()} XP
          </p>
        </div>
        <div
          className="flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1"
          style={{ borderColor: `${domain.accent}40` }}
          title="Current streak"
        >
          <span aria-hidden>{domain.streak > 0 ? '🔥' : '·'}</span>
          <span className="stat text-sm font-semibold" style={{ color: domain.accent }}>
            {domain.streak}
          </span>
        </div>
      </div>

      <XPBar xp={domain.xp} accent={domain.accent} />

      <QuestList
        quests={domain.quests}
        accent={domain.accent}
        onToggle={(qid) => onToggleQuest(domain.id, qid)}
        onRemove={(qid) => onRemoveQuest(domain.id, qid)}
        onAdd={(label, xp) => onAddQuest(domain.id, label, xp)}
      />
    </section>
  );
}
