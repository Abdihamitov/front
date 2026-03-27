import { useState, useEffect, useCallback } from "react";
import {
  gamesApi,
  learningApi,
  quizApi,
  userApi,
  lobbyApi,
} from "../api/services.api";
import {
  Game,
  GameDetail,
  Course,
  QuizQuestion,
  UserStats,
  Lobby,
} from "../types";
import { useQuizStore } from "../store";

// ─── Generic async hook ───────────────────────────────────────────────────────

function useAsync<T>(fn: () => Promise<T>, deps: unknown[] = []) {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await fn();
      setData(result);
    } catch (err: unknown) {
      setError((err as Error).message ?? "Ошибка загрузки");
    } finally {
      setIsLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    run();
  }, [run]);

  return { data, isLoading, error, refetch: run };
}

// ─── Games ───────────────────────────────────────────────────────────────────

export const useGames = () => useAsync<Game[]>(() => gamesApi.getAll(), []);

export const useGameDetail = (id: number) =>
  useAsync<GameDetail>(() => gamesApi.getById(id), [id]);

// ─── Courses / Learning ───────────────────────────────────────────────────────

export const useCourses = () =>
  useAsync<Course[]>(() => learningApi.getCourses(), []);

export const useCourse = (courseId: number) =>
  useAsync<Course>(() => learningApi.getCourseById(courseId), [courseId]);

// ─── User Stats ───────────────────────────────────────────────────────────────

export const useUserStats = () =>
  useAsync<UserStats>(() => userApi.getStats(), []);

// ─── Quiz ────────────────────────────────────────────────────────────────────

export const useQuiz = () => {
  const {
    setQuestions,
    answerQuestion,
    questions,
    currentIndex,
    answers,
    isFinished,
    setResult,
  } = useQuizStore();
  const [isLoading, setIsLoading] = useState(false);

  const start = useCallback(async () => {
    setIsLoading(true);
    const qs: QuizQuestion[] = await quizApi.getQuestions();
    setQuestions(qs);
    setIsLoading(false);
  }, [setQuestions]);

  const submit = useCallback(async () => {
    const result = await quizApi.submitAnswers(answers);
    setResult(result);
    return result;
  }, [answers, setResult]);

  return {
    questions,
    currentIndex,
    isFinished,
    isLoading,
    start,
    answerQuestion,
    submit,
  };
};

// ─── Lobby polling ────────────────────────────────────────────────────────────

export const useLobbyPolling = (code: string | null, intervalMs = 3000) => {
  const [lobby, setLobby] = useState<Lobby | null>(null);

  useEffect(() => {
    if (!code) return;

    const poll = async () => {
      try {
        const data = await lobbyApi.getStatus(code);
        setLobby(data);
      } catch {}
    };

    poll();
    const id = setInterval(poll, intervalMs);
    return () => clearInterval(id);
  }, [code, intervalMs]);

  return lobby;
};
