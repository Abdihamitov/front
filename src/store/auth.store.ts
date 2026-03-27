import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User, LoginPayload, RegisterPayload } from "../types";
import { authApi } from "../api/auth.api";
import { saveTokens, clearTokens, getRefreshToken } from "../api/axiosInstance";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
  fetchMe: () => Promise<void>;
  clearError: () => void;
  loginAsGuest: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (payload) => {
        set({ isLoading: true, error: null });
        try {
          const tokens = await authApi.login(payload);
          saveTokens(tokens.access_token, tokens.refresh_token);
          const user = await authApi.me();
          set({ user, isAuthenticated: true, isLoading: false });
        } catch (err: unknown) {
          const message =
            (err as { response?: { data?: { detail?: string } } })?.response
              ?.data?.detail ?? "Ошибка входа";
          set({ error: message, isLoading: false });
          throw err;
        }
      },

      register: async (payload) => {
        set({ isLoading: true, error: null });
        try {
          const tokens = await authApi.register(payload);
          saveTokens(tokens.access_token, tokens.refresh_token);
          const user = await authApi.me();
          set({ user, isAuthenticated: true, isLoading: false });
        } catch (err: unknown) {
          const message =
            (err as { response?: { data?: { detail?: string } } })?.response
              ?.data?.detail ?? "Ошибка регистрации";
          set({ error: message, isLoading: false });
          throw err;
        }
      },

      logout: async () => {
        const refresh = getRefreshToken();
        try {
          if (refresh) await authApi.logout(refresh);
        } finally {
          clearTokens();
          set({ user: null, isAuthenticated: false });
        }
      },

      fetchMe: async () => {
        set({ isLoading: true });
        try {
          const user = await authApi.me();
          set({ user, isAuthenticated: true, isLoading: false });
        } catch {
          clearTokens();
          set({ user: null, isAuthenticated: false, isLoading: false });
        }
      },

      clearError: () => set({ error: null }),

      // Гость — без токена, просто флаг
      loginAsGuest: () => {
        set({ isAuthenticated: false, user: null });
      },
    }),
    {
      name: "el-oyun-auth",

      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
