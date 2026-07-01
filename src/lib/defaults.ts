import type { AppState, Domain } from '../types';
import { todayKey } from './date';

export const uid = (): string =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

interface DomainSeed {
  id: string;
  name: string;
  accent: string;
  quests: { label: string; xp: number }[];
}

/** The five life domains, each with a distinct accent and starter quests. */
const DOMAIN_SEEDS: DomainSeed[] = [
  {
    id: 'health',
    name: 'Health & Discipline',
    accent: '#4ADE80',
    quests: [
      { label: 'Train / move body', xp: 20 },
      { label: 'Sleep 7+ hours', xp: 15 },
      { label: 'No junk food', xp: 15 },
    ],
  },
  {
    id: 'business',
    name: 'Business',
    accent: '#38BDF8',
    quests: [
      { label: 'Deep work block', xp: 25 },
      { label: 'Client / sales touchpoint', xp: 20 },
      { label: 'Ship one thing', xp: 20 },
    ],
  },
  {
    id: 'trading',
    name: 'Trading Discipline',
    accent: '#FBBF24',
    quests: [
      { label: 'Follow the plan (no revenge trades)', xp: 25 },
      { label: 'Journal every position', xp: 15 },
      { label: 'Respect risk limits', xp: 20 },
    ],
  },
  {
    id: 'faith',
    name: 'Faith',
    accent: '#A78BFA',
    quests: [
      { label: 'Prayer / reflection', xp: 20 },
      { label: 'Scripture / study', xp: 15 },
    ],
  },
  {
    id: 'relationship',
    name: 'Relationship',
    accent: '#FB7185',
    quests: [
      { label: 'Quality time, phone away', xp: 20 },
      { label: 'Act of service', xp: 15 },
    ],
  },
];

function seedDomain(seed: DomainSeed): Domain {
  return {
    id: seed.id,
    name: seed.name,
    accent: seed.accent,
    xp: 0,
    streak: 0,
    lastCompletedDate: null,
    quests: seed.quests.map((q) => ({
      id: uid(),
      label: q.label,
      xp: q.xp,
      done: false,
    })),
  };
}

export function defaultState(): AppState {
  return {
    version: 1,
    lastResetDate: todayKey(),
    domains: DOMAIN_SEEDS.map(seedDomain),
    bossFights: [
      { id: uid(), label: 'Land a new retainer client', xp: 200, done: false },
      { id: uid(), label: 'Publish 5 pieces of content', xp: 120, done: false },
      { id: uid(), label: 'Green trading week', xp: 150, done: false },
    ],
  };
}
