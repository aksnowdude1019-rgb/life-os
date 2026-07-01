import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { AppState, Domain } from '../types';
import { loadState, saveState } from '../lib/storage';
import { uid } from '../lib/defaults';
import { todayKey, yesterdayKey } from '../lib/date';
import { recomputeStreak } from '../lib/streak';
import { levelFromXp } from '../lib/xp';

export interface LevelUp {
  id: string;
  /** Domain name, or "Overall" for the top-level bar. */
  scope: string;
  level: number;
  accent: string;
}

const OVERALL_ACCENT = '#38BDF8';

function domainXp(domains: Domain[]): number {
  return domains.reduce((sum, d) => sum + d.xp, 0);
}

function bossXp(state: AppState): number {
  return state.bossFights
    .filter((b) => b.done)
    .reduce((sum, b) => sum + b.xp, 0);
}

/** Overall XP = all domain XP plus completed boss-fight XP. */
function computeOverallXp(state: AppState): number {
  return domainXp(state.domains) + bossXp(state);
}

/** Snapshot of every tracked level, used to detect increases across updates. */
function levelSnapshot(state: AppState): Record<string, number> {
  const snap: Record<string, number> = {
    __overall__: levelFromXp(computeOverallXp(state)),
  };
  for (const d of state.domains) snap[d.id] = levelFromXp(d.xp);
  return snap;
}

export function useLifeOS() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [levelUps, setLevelUps] = useState<LevelUp[]>([]);
  const levels = useRef<Record<string, number>>(levelSnapshot(state));

  // Persist on every change.
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Detect level increases (overall + per domain) and queue toasts.
  useEffect(() => {
    const next = levelSnapshot(state);
    const events: LevelUp[] = [];
    for (const d of state.domains) {
      if (next[d.id] > (levels.current[d.id] ?? 1)) {
        events.push({ id: uid(), scope: d.name, level: next[d.id], accent: d.accent });
      }
    }
    if (next.__overall__ > (levels.current.__overall__ ?? 1)) {
      events.push({
        id: uid(),
        scope: 'Overall',
        level: next.__overall__,
        accent: OVERALL_ACCENT,
      });
    }
    levels.current = next;
    if (events.length) setLevelUps((prev) => [...prev, ...events]);
  }, [state]);

  const dismissLevelUp = useCallback((id: string) => {
    setLevelUps((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const mutateDomain = useCallback(
    (domainId: string, fn: (d: Domain) => Domain) => {
      setState((s) => ({
        ...s,
        domains: s.domains.map((d) => (d.id === domainId ? fn(d) : d)),
      }));
    },
    [],
  );

  const toggleQuest = useCallback(
    (domainId: string, questId: string) => {
      const today = todayKey();
      const yesterday = yesterdayKey();
      mutateDomain(domainId, (d) => {
        let delta = 0;
        const quests = d.quests.map((q) => {
          if (q.id !== questId) return q;
          delta = q.done ? -q.xp : q.xp;
          return { ...q, done: !q.done };
        });
        const withQuests: Domain = { ...d, quests, xp: Math.max(0, d.xp + delta) };
        return { ...withQuests, ...recomputeStreak(withQuests, today, yesterday) };
      });
    },
    [mutateDomain],
  );

  const addQuest = useCallback(
    (domainId: string, label: string, xp: number) => {
      mutateDomain(domainId, (d) => ({
        ...d,
        quests: [...d.quests, { id: uid(), label, xp, done: false }],
      }));
    },
    [mutateDomain],
  );

  const removeQuest = useCallback(
    (domainId: string, questId: string) => {
      const today = todayKey();
      const yesterday = yesterdayKey();
      mutateDomain(domainId, (d) => {
        const quests = d.quests.filter((q) => q.id !== questId);
        const withQuests: Domain = { ...d, quests };
        // Removing the last unchecked quest can complete the domain.
        return { ...withQuests, ...recomputeStreak(withQuests, today, yesterday) };
      });
    },
    [mutateDomain],
  );

  const addBossFight = useCallback((label: string, xp: number) => {
    setState((s) => ({
      ...s,
      bossFights: [...s.bossFights, { id: uid(), label, xp, done: false }],
    }));
  }, []);

  const removeBossFight = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      bossFights: s.bossFights.filter((b) => b.id !== id),
    }));
  }, []);

  const toggleBossFight = useCallback((id: string) => {
    // Completing a boss fight credits its XP to overall progress (see
    // computeOverallXp); domains keep their own XP separate.
    setState((s) => ({
      ...s,
      bossFights: s.bossFights.map((b) =>
        b.id === id ? { ...b, done: !b.done } : b,
      ),
    }));
  }, []);

  const overallXp = useMemo(() => computeOverallXp(state), [state]);

  return {
    state,
    overallXp,
    levelUps,
    dismissLevelUp,
    toggleQuest,
    addQuest,
    removeQuest,
    addBossFight,
    removeBossFight,
    toggleBossFight,
  };
}
