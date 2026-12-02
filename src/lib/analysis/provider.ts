import type { AnalysisInput, AnalysisStage, CategoryId, Lesson } from '../../types';
import { demoTemplates, guessCategory } from '../../data/prompts';
import { sampleLessons } from '../../data/lessons';
import { uid } from '../utils';

export interface AnalysisContext {
  signal: AbortSignal;
  onStage: (stage: AnalysisStage['id'], progress: number) => void;
}

/**
 * The seam between the product and whatever AI does the actual work.
 * A production provider would upload the video, extract keyframes and
 * transcription, then call a vision-language model and validate the response
 * against `Lesson`. Nothing outside this folder needs to change.
 */
export interface AnalysisProvider {
  id: string;
  label: string;
  isDemo: boolean;
  stages: AnalysisStage[];
  analyze(input: AnalysisInput, ctx: AnalysisContext): Promise<Lesson>;
}

export const analysisStages: AnalysisStage[] = [
  { id: 'receive', label: 'Receiving video', detail: 'Checking the source and preparing the clip' },
  { id: 'identify', label: 'Identifying technique', detail: 'Matching the clip to a football concept' },
  { id: 'analyse', label: 'Analysing movement', detail: 'Reading body shape, foot placement and timing' },
  { id: 'write', label: 'Writing instructions', detail: 'Building a step-by-step coaching breakdown' },
  { id: 'visuals', label: 'Generating visuals', detail: 'Drawing annotated stage diagrams' },
];

const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const timer = window.setTimeout(() => {
      signal.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    function onAbort() {
      window.clearTimeout(timer);
      reject(new DOMException('Analysis cancelled', 'AbortError'));
    }
    signal.addEventListener('abort', onAbort, { once: true });
  });

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function sourceTypeFor(input: AnalysisInput) {
  if (input.mode === 'upload') return 'upload' as const;
  if (!input.url) return 'upload' as const;
  if (/tiktok\.com/i.test(input.url)) return 'tiktok' as const;
  if (/instagram\.com/i.test(input.url)) return 'instagram' as const;
  if (/youtu\.?be/i.test(input.url)) return 'youtube' as const;
  return 'upload' as const;
}

/**
 * Demonstration engine — NOT real video analysis.
 * It selects a hand-written coaching template and personalises the metadata so
 * the whole product flow can be exercised end to end.
 */
export const demoAnalysisProvider: AnalysisProvider = {
  id: 'demo',
  label: 'TekAI demonstration engine',
  isDemo: true,
  stages: analysisStages,

  async analyze(input, { signal, onStage }) {
    const category: CategoryId =
      input.category ?? guessCategory(`${input.description ?? ''} ${input.url ?? ''}`) ?? 'dribbling';

    const stageDurations: Record<AnalysisStage['id'], number> = {
      receive: 1100,
      identify: 1250,
      analyse: 1700,
      write: 1250,
      visuals: 1000,
    };

    for (const stage of analysisStages) {
      onStage(stage.id, 0);
      await wait(stageDurations[stage.id], signal);
      onStage(stage.id, 1);
    }

    const template = sampleLessons.find((l) => l.id === demoTemplates[category]) ?? sampleLessons[0];
    const lesson = clone(template);

    lesson.id = uid('lesson');
    lesson.createdAt = new Date().toISOString();
    lesson.isDemo = true;
    lesson.sourceType = sourceTypeFor(input);
    lesson.sourceUrl = input.mode === 'url' ? input.url : undefined;
    lesson.sourceLabel =
      input.mode === 'upload'
        ? `Uploaded file · ${input.fileName ?? 'video'}`
        : input.url ?? 'Shared link';
    lesson.summary = truncate(input.description, template.summary);
    lesson.cover = template.cover;
    (lesson as Lesson & { demoNote?: string }).demoNote = `Demonstration lesson built from the “${template.title}” template.`;
    return lesson;
  },
};

function truncate(description: string | undefined, fallback: string): string {
  if (!description) return fallback;
  const clean = description.trim();
  if (clean.length < 12) return fallback;
  return clean.length > 220 ? `${clean.slice(0, 217)}…` : clean;
}

export const activeProvider: AnalysisProvider = demoAnalysisProvider;

/** True when no real analysis backend has been configured. */
export const isDemoMode = activeProvider.isDemo;
