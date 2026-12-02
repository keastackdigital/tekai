import type { CategoryId, Lesson } from '../types';

/** Lesson titles used for suggestion chips on the analyse screen. */
export const suggestedPrompts: { label: string; category: CategoryId; description: string }[] = [
  {
    label: 'Beat a defender 1v1',
    category: 'dribbling',
    description: 'I want to learn how to beat a full-back when I am isolated on the wing.',
  },
  {
    label: 'Strike a clean first-time finish',
    category: 'shooting',
    description: 'How do I finish first time from a low cut-back?',
  },
  {
    label: 'Break down a low block',
    category: 'tactical',
    description: 'My team struggles to create chances against a deep 4-4-2.',
  },
  {
    label: 'Control a fast pass',
    category: 'first-touch',
    description: 'My first touch bounces off me when the pass is hit hard.',
  },
];

/**
 * Demonstration analysis templates keyed by category. A real provider would
 * replace `demoAnalysisProvider` and return its own lessons in this shape.
 */
export const demoTemplates: Record<CategoryId, string> = {
  dribbling: 'sample-knock-and-go',
  passing: 'sample-driven-pass',
  shooting: 'sample-side-foot-finish',
  'first-touch': 'sample-cushion-control',
  defending: 'sample-jockey',
  tactical: 'sample-third-man',
  positioning: 'sample-between-lines',
  speed: 'sample-first-step',
};

/** Keyword fallback for when the user does not pick a category. */
export const keywordCategories: { words: string[]; category: CategoryId }[] = [
  { words: ['dribble', '1v1', 'beat', 'skill', 'wing', 'full-back', 'defender'], category: 'dribbling' },
  { words: ['pass', 'through ball', 'cross', 'combination'], category: 'passing' },
  { words: ['shoot', 'shot', 'finish', 'goal', 'strike', 'volley'], category: 'shooting' },
  { words: ['touch', 'control', 'receive', 'aerial', 'chest'], category: 'first-touch' },
  { words: ['defend', 'tackle', 'jockey', 'press', 'marking'], category: 'defending' },
  { words: ['tactic', 'block', 'formation', 'pressing', 'overload', 'third man'], category: 'tactical' },
  { words: ['position', 'movement', 'space', 'between the lines', 'run'], category: 'positioning' },
  { words: ['speed', 'sprint', 'agility', 'acceleration', 'fast', 'quick'], category: 'speed' },
];

export function guessCategory(text: string): CategoryId | undefined {
  const lower = text.toLowerCase();
  let best: { category: CategoryId; hits: number } | undefined;
  for (const entry of keywordCategories) {
    const hits = entry.words.filter((w) => lower.includes(w)).length;
    if (hits > 0 && (!best || hits > best.hits)) best = { category: entry.category, hits };
  }
  return best?.category;
}

export function findLessonById(id: string, extra: Lesson[] = []): Lesson | undefined {
  return extra.find((l) => l.id === id) ?? undefined;
}
