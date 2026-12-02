import type { Lesson, Preferences, Profile, SavedEntry } from '../types';
import { sampleLessons } from '../data/lessons';

const STORAGE_KEY = 'tekai.workspace.v1';

export interface PersistedState {
  version: 1;
  profile: Profile;
  preferences: Preferences;
  lessons: Lesson[];
  saved: SavedEntry[];
  seed: boolean;
}

export const defaultProfile: Profile = {
  name: 'Alex Morgan',
  username: 'alexmorgan',
  position: 'Right winger',
  level: 'Intermediate',
  club: 'Riverside FC',
  goal: 'Beat my marker consistently in 1v1 situations',
};

export const defaultPreferences: Preferences = {
  theme: 'dark',
  weeklyTarget: 3,
  autoSave: true,
  reducedMotion: false,
};

export function buildSeed(): PersistedState {
  const daysAgo = (n: number) => new Date(Date.now() - n * 86_400_000).toISOString();
  const analysed = seedCopy('demo-analysed-1', 'sample-knock-and-go', daysAgo(2));
  const analysed2 = seedCopy('demo-analysed-2', 'sample-side-foot-finish', daysAgo(5));

  return {
    version: 1,
    seed: true,
    profile: defaultProfile,
    preferences: defaultPreferences,
    lessons: [analysed, analysed2],
    saved: [
      { lessonId: 'demo-analysed-1', savedAt: daysAgo(2), favourite: true },
      { lessonId: 'sample-cushion-control', savedAt: daysAgo(6), favourite: false },
      { lessonId: 'sample-third-man', savedAt: daysAgo(9), favourite: true },
    ],
  };
}

function seedCopy(id: string, templateId: string, createdAt: string): Lesson {
  const template = sampleLessons.find((l) => l.id === templateId) ?? sampleLessons[0];
  return {
    ...(JSON.parse(JSON.stringify(template)) as Lesson),
    id,
    createdAt,
    isDemo: true,
    sourceLabel: 'Demo tutorial',
  };
}

export function loadState(): PersistedState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedState;
    if (parsed?.version !== 1 || !Array.isArray(parsed.lessons) || !Array.isArray(parsed.saved)) {
      return null;
    }
    return {
      ...parsed,
      profile: { ...defaultProfile, ...parsed.profile },
      preferences: { ...defaultPreferences, ...parsed.preferences },
    };
  } catch {
    return null;
  }
}

export function saveState(state: PersistedState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* Storage can be full or unavailable (private mode) — the app keeps running in memory. */
  }
}

export function clearState(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}
