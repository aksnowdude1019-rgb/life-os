export interface Quest {
  id: string;
  label: string;
  xp: number;
  /** Whether the quest is checked off for the current day. */
  done: boolean;
}

export interface Domain {
  id: string;
  name: string;
  /** Tailwind-independent hex accent used for glyphs, bars and borders. */
  accent: string;
  xp: number;
  quests: Quest[];
  /** Consecutive-day streak of fully-completed quest logs. */
  streak: number;
  /** ISO date (YYYY-MM-DD) the domain was last fully completed, or null. */
  lastCompletedDate: string | null;
}

export interface BossFight {
  id: string;
  label: string;
  xp: number;
  done: boolean;
}

export interface AppState {
  domains: Domain[];
  bossFights: BossFight[];
  /** ISO date (YYYY-MM-DD) of the last daily reset applied. */
  lastResetDate: string;
  /** Schema version for future migrations. */
  version: number;
}
