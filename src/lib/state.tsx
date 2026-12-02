import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { Lesson, Preferences, Profile, SavedEntry } from '../types';
import { sampleLessons } from '../data/lessons';
import { buildSeed, clearState, loadState, saveState, type PersistedState } from '../lib/storage';

interface Toast {
  id: string;
  message: string;
  tone: 'success' | 'error' | 'info';
}

interface AppState extends PersistedState {
  hydrated: boolean;
}

type Action =
  | { type: 'hydrate'; state: PersistedState }
  | { type: 'addLesson'; lesson: Lesson; autoSave: boolean }
  | { type: 'saveLesson'; lessonId: string }
  | { type: 'removeLesson'; lessonId: string }
  | { type: 'toggleFavourite'; lessonId: string }
  | { type: 'updateProfile'; profile: Partial<Profile> }
  | { type: 'updatePreferences'; preferences: Partial<Preferences> }
  | { type: 'reset' };

const initialState: AppState = {
  ...buildSeed(),
  hydrated: false,
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'hydrate':
      return { ...action.state, hydrated: true };
    case 'addLesson': {
      const saved = [...state.saved];
      if (action.autoSave && !saved.some((s) => s.lessonId === action.lesson.id)) {
        saved.unshift({ lessonId: action.lesson.id, savedAt: new Date().toISOString(), favourite: false });
      }
      return { ...state, lessons: [action.lesson, ...state.lessons], saved };
    }
    case 'saveLesson': {
      if (state.saved.some((s) => s.lessonId === action.lessonId)) return state;
      return {
        ...state,
        saved: [
          { lessonId: action.lessonId, savedAt: new Date().toISOString(), favourite: false },
          ...state.saved,
        ],
      };
    }
    case 'removeLesson':
      return { ...state, saved: state.saved.filter((s) => s.lessonId !== action.lessonId) };
    case 'toggleFavourite':
      return {
        ...state,
        saved: state.saved.map((s) =>
          s.lessonId === action.lessonId ? { ...s, favourite: !s.favourite } : s,
        ),
      };
    case 'updateProfile':
      return { ...state, profile: { ...state.profile, ...action.profile } };
    case 'updatePreferences':
      return { ...state, preferences: { ...state.preferences, ...action.preferences } };
    case 'reset':
      return { ...buildSeed(), hydrated: true };
    default:
      return state;
  }
}

interface AppContextValue {
  state: AppState;
  allLessons: Lesson[];
  savedEntries: SavedEntry[];
  savedLessons: { lesson: Lesson; entry: SavedEntry }[];
  recentAnalyses: Lesson[];
  getLesson: (id: string) => Lesson | undefined;
  isSaved: (id: string) => boolean;
  isFavourite: (id: string) => boolean;
  addLesson: (lesson: Lesson) => void;
  saveLesson: (id: string) => void;
  removeLesson: (id: string) => void;
  toggleFavourite: (id: string) => void;
  updateProfile: (profile: Partial<Profile>) => void;
  updatePreferences: (preferences: Partial<Preferences>) => void;
  resetDemo: () => void;
  toasts: Toast[];
  notify: (message: string, tone?: Toast['tone']) => void;
  dismissToast: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const stored = loadState();
    dispatch({ type: 'hydrate', state: stored ?? buildSeed() });
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    const persisted: PersistedState = {
      version: 1,
      seed: state.seed,
      profile: state.profile,
      preferences: state.preferences,
      lessons: state.lessons,
      saved: state.saved,
    };
    saveState(persisted);
    document.documentElement.dataset.theme = state.preferences.theme;
    document.documentElement.dataset.motion = state.preferences.reducedMotion ? 'reduced' : 'full';
  }, [state]);

  useEffect(() => {
    const current = timers.current;
    return () => current.forEach((t) => window.clearTimeout(t));
  }, []);

  const notify = useCallback((message: string, tone: Toast['tone'] = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    const timer = window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
    timers.current.push(timer);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const allLessons = useMemo(() => {
    const userIds = new Set(state.lessons.map((l) => l.id));
    return [...state.lessons, ...sampleLessons.filter((l) => !userIds.has(l.id))];
  }, [state.lessons]);

  const getLesson = useCallback((id: string) => allLessons.find((l) => l.id === id), [allLessons]);

  const savedEntries = useMemo(
    () => [...state.saved].sort((a, b) => +new Date(b.savedAt) - +new Date(a.savedAt)),
    [state.saved],
  );

  const savedLessons = useMemo(
    () =>
      savedEntries
        .map((entry) => {
          const lesson = allLessons.find((l) => l.id === entry.lessonId);
          return lesson ? { lesson, entry } : null;
        })
        .filter((x): x is { lesson: Lesson; entry: SavedEntry } => Boolean(x)),
    [savedEntries, allLessons],
  );

  const recentAnalyses = useMemo(
    () => [...state.lessons].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)),
    [state.lessons],
  );

  const addLesson = useCallback(
    (lesson: Lesson) => {
      dispatch({ type: 'addLesson', lesson, autoSave: state.preferences.autoSave });
    },
    [state.preferences.autoSave],
  );

  const saveLesson = useCallback(
    (id: string) => {
      if (state.saved.some((s) => s.lessonId === id)) {
        notify('This lesson is already in your library', 'info');
        return;
      }
      dispatch({ type: 'saveLesson', lessonId: id });
      notify('Saved to your library');
    },
    [state.saved, notify],
  );

  const removeLesson = useCallback(
    (id: string) => {
      dispatch({ type: 'removeLesson', lessonId: id });
      notify('Removed from your library', 'info');
    },
    [notify],
  );

  const toggleFavourite = useCallback((id: string) => {
    dispatch({ type: 'toggleFavourite', lessonId: id });
  }, []);

  const updateProfile = useCallback(
    (profile: Partial<Profile>) => {
      dispatch({ type: 'updateProfile', profile });
      notify('Profile updated');
    },
    [notify],
  );

  const updatePreferences = useCallback((preferences: Partial<Preferences>) => {
    dispatch({ type: 'updatePreferences', preferences });
  }, []);

  const resetDemo = useCallback(() => {
    clearState();
    dispatch({ type: 'reset' });
    notify('Workspace reset to the sample data', 'info');
  }, [notify]);

  const value: AppContextValue = {
    state,
    allLessons,
    savedEntries,
    savedLessons,
    recentAnalyses,
    getLesson,
    isSaved: (id) => state.saved.some((s) => s.lessonId === id),
    isFavourite: (id) => Boolean(state.saved.find((s) => s.lessonId === id)?.favourite),
    addLesson,
    saveLesson,
    removeLesson,
    toggleFavourite,
    updateProfile,
    updatePreferences,
    resetDemo,
    toasts,
    notify,
    dismissToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
