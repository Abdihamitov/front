// ─── Auth ────────────────────────────────────────────────────────────────────

export interface LoginPayload {
  username: string;
  password: string;
}

export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
  age: number;
  gender: 'M' | 'F';
  avatar?: string; // выбранный персонаж
}

export interface TokenPair {
  access_token: string;
  refresh_token: string;
  token_type: string;
}

// ─── User ────────────────────────────────────────────────────────────────────

export interface User {
  id: number;
  username: string;
  email: string;
  age: number;
  gender: 'M' | 'F';
  avatar: string | null;
  created_at: string;
}

export interface UserStats {
  games_learned: number;
  quizzes_passed: number;
  correct_answers: number;
  friends_count: number;
  games_learned_pct: number;
  quizzes_passed_pct: number;
  correct_answers_pct: number;
}

// ─── Games ───────────────────────────────────────────────────────────────────

export interface Game {
  id: number;
  title: string;
  description: string;
  image_url: string;
  rating: number;
  category: string;
}

export interface GameDetail extends Game {
  history: string;
  instructions: string;
  rules: string;
}

// ─── Lessons / Обучение ───────────────────────────────────────────────────────

export interface Lesson {
  id: number;
  title: string;
  duration: string; // "08:34"
  is_completed: boolean;
  is_locked: boolean;
}

export interface Course {
  id: number;
  title: string;
  sections_count: number;
  duration: string;
  rating: number;
  lessons: Lesson[];
}

// ─── Quiz ────────────────────────────────────────────────────────────────────

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correct_index: number;
}

export interface QuizResult {
  total: number;
  correct: number;
  score_pct: number;
}

// ─── Lobby / Multiplayer ─────────────────────────────────────────────────────

export type PlayMode = 'solo' | 'multiplayer';

export interface Lobby {
  code: string;
  qr_url: string;
  participants_count: number;
  is_ready: boolean;
}

// ─── Settings ────────────────────────────────────────────────────────────────

export type Language = 'ru' | 'ky' | 'en';

export interface AppSettings {
  language: Language;
  sound_enabled: boolean;
  music_enabled: boolean;
}
