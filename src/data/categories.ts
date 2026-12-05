import type { Category } from '../types';
import { sampleLessons } from './lessons';

/** Counted from the catalogue so the numbers on cards match the lessons behind them. */
const countLessons = (id: Category['id']) => sampleLessons.filter((l) => l.category === id).length;

export const categories: Category[] = [
  {
    id: 'dribbling',
    name: 'Dribbling & Skills',
    short: 'Dribbling',
    blurb: 'Beat a defender in one move and keep the ball under control at speed.',
    skills: ['Change of direction', 'Feints & body shape', 'Close control', '1v1 execution'],
    cover: '/img/dribbling.jpg',
    lessonCount: countLessons('dribbling'),
  },
  {
    id: 'passing',
    name: 'Passing & Receiving',
    short: 'Passing',
    blurb: 'Weight, angle and disguise — the three things that make a pass a weapon.',
    skills: ['Driven passing', 'Through balls', 'Receiving on the half-turn', 'Combination play'],
    cover: '/img/passing.jpg',
    lessonCount: countLessons('passing'),
  },
  {
    id: 'shooting',
    name: 'Shooting & Finishing',
    short: 'Finishing',
    blurb: 'Strike cleanly, pick the corner, and finish before the goalkeeper sets.',
    skills: ['Side-foot finish', 'Laces drive', 'First-time finishing', 'Near-post technique'],
    cover: '/img/shooting.jpg',
    lessonCount: countLessons('shooting'),
  },
  {
    id: 'first-touch',
    name: 'First Touch & Ball Control',
    short: 'First touch',
    blurb: 'Your first touch buys the time for everything that follows.',
    skills: ['Cushion control', 'Directional first touch', 'Aerial control', 'Turning under pressure'],
    cover: '/img/first-touch.jpg',
    lessonCount: countLessons('first-touch'),
  },
  {
    id: 'defending',
    name: 'Defending',
    short: 'Defending',
    blurb: 'Delay, angle and timing — defending is a skill, not just an attitude.',
    skills: ['Jockeying', 'Front-foot pressing', 'Block tackling', 'Recovery runs'],
    cover: '/img/defending.jpg',
    lessonCount: countLessons('defending'),
  },
  {
    id: 'tactical',
    name: 'Tactical Understanding',
    short: 'Tactics',
    blurb: 'Why good players are in the right place two passes before the ball arrives.',
    skills: ['Breaking a low block', 'Third-man runs', 'Overloads', 'Rest defence'],
    cover: '/img/tactical.jpg',
    lessonCount: countLessons('tactical'),
  },
  {
    id: 'positioning',
    name: 'Positioning & Movement',
    short: 'Positioning',
    blurb: 'Find the space between the lines and make yourself impossible to mark.',
    skills: ['Half-space receiving', 'Blind-side runs', 'Pulling away', 'Scanning'],
    cover: '/img/positioning.jpg',
    lessonCount: countLessons('positioning'),
  },
  {
    id: 'speed',
    name: 'Speed & Agility',
    short: 'Speed',
    blurb: 'Sprint mechanics and change-of-direction speed you can actually train.',
    skills: ['Acceleration mechanics', 'Deceleration', 'Lateral agility', 'Sprint form'],
    cover: '/img/speed.jpg',
    lessonCount: countLessons('speed'),
  },
];

export const categoryById = (id: string) => categories.find((c) => c.id === id);

export const difficultyLevels = ['Beginner', 'Intermediate', 'Advanced'] as const;
