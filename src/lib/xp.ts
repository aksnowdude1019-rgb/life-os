/** XP required per level scales quadratically. Tunable in one place. */
const XP_DIVISOR = 40;

/** level = floor(sqrt(xp / 40)) + 1 */
export function levelFromXp(xp: number): number {
  if (xp <= 0) return 1;
  return Math.floor(Math.sqrt(xp / XP_DIVISOR)) + 1;
}

/** Total XP required to first reach a given level. */
export function xpForLevel(level: number): number {
  if (level <= 1) return 0;
  return XP_DIVISOR * (level - 1) * (level - 1);
}

export interface LevelProgress {
  level: number;
  /** XP accumulated inside the current level. */
  intoLevel: number;
  /** XP span between the current level and the next. */
  levelSpan: number;
  /** 0..1 fraction of the way to the next level. */
  ratio: number;
}

export function levelProgress(xp: number): LevelProgress {
  const level = levelFromXp(xp);
  const floor = xpForLevel(level);
  const ceil = xpForLevel(level + 1);
  const levelSpan = ceil - floor;
  const intoLevel = xp - floor;
  return {
    level,
    intoLevel,
    levelSpan,
    ratio: levelSpan > 0 ? intoLevel / levelSpan : 0,
  };
}
