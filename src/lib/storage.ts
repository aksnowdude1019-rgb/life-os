import type { AppState } from '../types';
import { defaultState } from './defaults';
import { todayKey, yesterdayKey } from './date';

const STORAGE_KEY = 'life-os:v1';

/**
 * Apply the rollover for a new day: clear today's quest checkmarks and break
 * any streak whose last completion is older than yesterday. Idempotent within
 * a single day via lastResetDate.
 */
export function applyDailyReset(state: AppState): AppState {
  const today = todayKey();
  if (state.lastResetDate === today) return state;

  const yesterday = yesterdayKey();
  return {
    ...state,
    lastResetDate: today,
    domains: state.domains.map((d) => ({
      ...d,
      quests: d.quests.map((q) => ({ ...q, done: false })),
      // A streak survives only if it was kept alive today or yesterday.
      streak:
        d.lastCompletedDate === today || d.lastCompletedDate === yesterday
          ? d.streak
          : 0,
    })),
  };
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw) as AppState;
    if (!parsed || !Array.isArray(parsed.domains)) return defaultState();
    return applyDailyReset(parsed);
  } catch {
    return defaultState();
  }
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or unavailable — non-fatal, state stays in memory.
  }
}
