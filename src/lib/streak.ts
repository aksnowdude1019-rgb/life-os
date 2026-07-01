import type { Domain } from '../types';

export function isDomainComplete(domain: Domain): boolean {
  return domain.quests.length > 0 && domain.quests.every((q) => q.done);
}

/**
 * Recompute a domain's streak from its current completion state. Reversible:
 * checking the final quest credits today; unchecking it revokes that credit.
 */
export function recomputeStreak(
  domain: Domain,
  today: string,
  yesterday: string,
): Pick<Domain, 'streak' | 'lastCompletedDate'> {
  const complete = isDomainComplete(domain);
  const creditedToday = domain.lastCompletedDate === today;

  if (complete && !creditedToday) {
    const continues = domain.lastCompletedDate === yesterday;
    return {
      streak: continues ? domain.streak + 1 : 1,
      lastCompletedDate: today,
    };
  }

  if (!complete && creditedToday) {
    const restored = Math.max(0, domain.streak - 1);
    return {
      streak: restored,
      // Keep the chain "alive through yesterday" so it can resume tomorrow.
      lastCompletedDate: restored > 0 ? yesterday : null,
    };
  }

  return { streak: domain.streak, lastCompletedDate: domain.lastCompletedDate };
}
