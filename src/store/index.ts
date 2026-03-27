import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppSettings, Language } from '../types';

// ─── Settings Store ───────────────────────────────────────────────────────────

interface SettingsState extends AppSettings {
  setLanguage: (lang: Language) => void;
  toggleSound: () => void;
  toggleMusic: () => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      language: 'ru',
      sound_enabled: true,
      music_enabled: true,

      setLanguage: (language) => set({ language }),
      toggleSound: () => set((s) => ({ sound_enabled: !s.sound_enabled })),
      toggleMusic: () => set((s) => ({ music_enabled: !s.music_enabled })),
    }),
    { name: 'el-oyun-settings' }
  )
);

// ─── Register Flow Store (multi-step) ─────────────────────────────────────────
// Шаг 1: имя/email/возраст/пол → Шаг 2: выбор аватара → Шаг 3: пароль

interface RegisterFlowState {
  step: 1 | 2 | 3;
  name: string;
  email: string;
  age: number | null;
  gender: 'M' | 'F' | null;
  avatar: string | null;
  password: string;

  setStep: (step: 1 | 2 | 3) => void;
  setPersonalInfo: (data: { name: string; email: string; age: number; gender: 'M' | 'F' }) => void;
  setAvatar: (avatar: string) => void;
  setPassword: (password: string) => void;
  reset: () => void;
}

const defaultRegisterState = {
  step: 1 as const,
  name: '',
  email: '',
  age: null,
  gender: null,
  avatar: null,
  password: '',
};

export const useRegisterFlowStore = create<RegisterFlowState>((set) => ({
  ...defaultRegisterState,

  setStep: (step) => set({ step }),
  setPersonalInfo: (data) =>
    set({ name: data.name, email: data.email, age: data.age, gender: data.gender }),
  setAvatar: (avatar) => set({ avatar }),
  setPassword: (password) => set({ password }),
  reset: () => set(defaultRegisterState),
}));

// ─── Game Flow Store ──────────────────────────────────────────────────────────

import { PlayMode } from '../types';

interface GameFlowState {
  selectedGameId: number | null;
  playMode: PlayMode | null;
  lobbyCode: string | null;

  selectGame: (id: number) => void;
  setPlayMode: (mode: PlayMode) => void;
  setLobbyCode: (code: string) => void;
  reset: () => void;
}

export const useGameFlowStore = create<GameFlowState>((set) => ({
  selectedGameId: null,
  playMode: null,
  lobbyCode: null,

  selectGame: (id) => set({ selectedGameId: id }),
  setPlayMode: (mode) => set({ playMode: mode }),
  setLobbyCode: (code) => set({ lobbyCode: code }),
  reset: () => set({ selectedGameId: null, playMode: null, lobbyCode: null }),
}));

// ─── Quiz Store ───────────────────────────────────────────────────────────────

import { QuizQuestion, QuizResult } from '../types';

interface QuizState {
  questions: QuizQuestion[];
  currentIndex: number;
  answers: { question_id: number; answer_index: number }[];
  result: QuizResult | null;
  isFinished: boolean;

  setQuestions: (questions: QuizQuestion[]) => void;
  answerQuestion: (question_id: number, answer_index: number) => void;
  setResult: (result: QuizResult) => void;
  reset: () => void;
}

export const useQuizStore = create<QuizState>((set, get) => ({
  questions: [],
  currentIndex: 0,
  answers: [],
  result: null,
  isFinished: false,

  setQuestions: (questions) => set({ questions, currentIndex: 0, answers: [], result: null, isFinished: false }),

  answerQuestion: (question_id, answer_index) => {
    const { answers, questions, currentIndex } = get();
    const newAnswers = [...answers, { question_id, answer_index }];
    const isLast = currentIndex >= questions.length - 1;
    set({
      answers: newAnswers,
      currentIndex: isLast ? currentIndex : currentIndex + 1,
      isFinished: isLast,
    });
  },

  setResult: (result) => set({ result }),
  reset: () => set({ questions: [], currentIndex: 0, answers: [], result: null, isFinished: false }),
}));
