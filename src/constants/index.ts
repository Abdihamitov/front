export const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000';

export const TOKEN_KEYS = {
  ACCESS: 'el_oyun_access',
  REFRESH: 'el_oyun_refresh',
} as const;

export const ROUTES = {
  SPLASH: '/',
  SIGN_IN: '/sign-in',
  REGISTER: '/register',
  SELECT_AVATAR: '/select-avatar',

  PROFILE: '/profile',
  ABOUT: '/about',
  SETTINGS: '/settings',

  GAMES: '/games',
  GAME_DETAIL: '/games/:id',
  GAME_MODE: '/games/:id/mode',
  GAME_LOBBY: '/games/:id/lobby',

  LEARNING: '/learning',
  LESSON: '/learning/:courseId/lesson/:lessonId',

  QUIZ: '/quiz',

  COMPETITIONS: '/competitions',
} as const;

export const AVATAR_OPTIONS = [
  { id: 'grandpa', label: 'Дедушка', ageGroup: '20-40', gender: 'M' },
  { id: 'grandma', label: 'Бабушка', ageGroup: '20-40', gender: 'F' },
  { id: 'boy',     label: 'Мальчик', ageGroup: '12-20', gender: 'M' },
  { id: 'girl',    label: 'Девочка', ageGroup: '12-20', gender: 'F' },
] as const;
