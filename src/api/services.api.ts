import api from "./axiosInstance";
import {
  Game,
  GameDetail,
  Course,
  QuizQuestion,
  QuizResult,
  Lobby,
  UserStats,
} from "../types";

// ─── User / Profile ───────────────────────────────────────────────────────────

export const userApi = {
  getStats: () =>
    api.get<UserStats>("/api/v1/users/me/stats").then((r) => r.data),

  updateAvatar: (avatar: string) =>
    api.patch("/api/v1/users/me", { avatar }).then((r) => r.data),

  inviteFriend: (email: string) =>
    api.post("/api/v1/users/invite", { email }).then((r) => r.data),
};

// ─── Games ───────────────────────────────────────────────────────────────────

export const gamesApi = {
  getAll: () => api.get<Game[]>("/api/v1/games").then((r) => r.data),

  getById: (id: number) =>
    api.get<GameDetail>(`/api/v1/games/${id}`).then((r) => r.data),
};

// ─── Learning / Courses ───────────────────────────────────────────────────────

export const learningApi = {
  getCourses: () => api.get<Course[]>("/api/v1/courses").then((r) => r.data),

  getCourseById: (courseId: number) =>
    api.get<Course>(`/api/v1/courses/${courseId}`).then((r) => r.data),

  completeLesson: (courseId: number, lessonId: number) =>
    api
      .post(`/api/v1/courses/${courseId}/lessons/${lessonId}/complete`)
      .then((r) => r.data),
};

// ─── Quiz ────────────────────────────────────────────────────────────────────

export const quizApi = {
  getQuestions: () =>
    api.get<QuizQuestion[]>("/api/v1/quiz/questions").then((r) => r.data),

  submitAnswers: (answers: { question_id: number; answer_index: number }[]) =>
    api
      .post<QuizResult>("/api/v1/quiz/submit", { answers })
      .then((r) => r.data),
};

// ─── Lobby / Multiplayer ─────────────────────────────────────────────────────

export const lobbyApi = {
  create: (gameId: number) =>
    api
      .post<Lobby>("/api/v1/lobby/create", { game_id: gameId })
      .then((r) => r.data),

  join: (code: string) =>
    api.post<Lobby>("/api/v1/lobby/join", { code }).then((r) => r.data),

  getStatus: (code: string) =>
    api.get<Lobby>(`/api/v1/lobby/${code}`).then((r) => r.data),
};
