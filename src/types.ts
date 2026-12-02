export type CategoryId =
  | 'dribbling'
  | 'passing'
  | 'shooting'
  | 'first-touch'
  | 'defending'
  | 'tactical'
  | 'positioning'
  | 'speed';

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type SourceType = 'youtube' | 'tiktok' | 'instagram' | 'upload' | 'tekai';

export interface Category {
  id: CategoryId;
  name: string;
  short: string;
  blurb: string;
  skills: string[];
  cover: string;
  lessonCount: number;
}

/** Diagram coordinates live in a 0–100 × 0–64 space (a pitch seen sideways-on). */
export interface DiagramMarker {
  x: number;
  y: number;
  kind: 'player' | 'ball' | 'opponent' | 'cone' | 'run';
  label?: string;
}

export interface DiagramArrow {
  from: [number, number];
  to: [number, number];
  curve?: number;
  label?: string;
  dashed?: boolean;
}

export interface DiagramCircle {
  x: number;
  y: number;
  r: number;
  label?: string;
}

export interface Diagram {
  stage: string;
  caption: string;
  markers: DiagramMarker[];
  arrows: DiagramArrow[];
  circles?: DiagramCircle[];
  ballPath?: [number, number][];
}

export interface BreakdownStep {
  title: string;
  body: string;
  cue?: string;
}

export interface Coaching {
  mistakes: string[];
  tips: string[];
  beginner: string;
  advanced: string;
  drills: string[];
}

export interface Lesson {
  id: string;
  title: string;
  summary: string;
  category: CategoryId;
  difficulty: Difficulty;
  practiceTime: string;
  sourceType: SourceType;
  sourceLabel: string;
  sourceUrl?: string;
  createdAt: string;
  /** true when the lesson came from the demonstration analysis engine. */
  isDemo: boolean;
  keyPoints: string[];
  steps: BreakdownStep[];
  technique: {
    feet?: string;
    body?: string;
    timing?: string;
  };
  matchApplication: string;
  diagrams: Diagram[];
  coaching: Coaching;
  cover?: string;
}

export interface SavedEntry {
  lessonId: string;
  savedAt: string;
  favourite: boolean;
}

export interface AnalysisInput {
  mode: 'url' | 'upload';
  url?: string;
  fileName?: string;
  description?: string;
  category?: CategoryId;
}

export type AnalysisStageId = 'receive' | 'identify' | 'analyse' | 'write' | 'visuals';

export interface AnalysisStage {
  id: AnalysisStageId;
  label: string;
  detail: string;
}

export interface Profile {
  name: string;
  username: string;
  position: string;
  level: Difficulty;
  club: string;
  goal: string;
}

export type Theme = 'dark' | 'light';

export interface Preferences {
  theme: Theme;
  weeklyTarget: number;
  autoSave: boolean;
  reducedMotion: boolean;
}
