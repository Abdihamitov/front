import api from "./axiosInstance";
import { LoginPayload, RegisterPayload, TokenPair, User } from "../types";

const AUTH = "/api/v1/auth";

export const authApi = {
  login: (payload: LoginPayload) =>
    api.post<TokenPair>(`${AUTH}/login`, payload).then((r) => r.data),

  register: (payload: RegisterPayload) =>
    api.post<TokenPair>(`${AUTH}/register`, payload).then((r) => r.data),

  refresh: (refresh_token: string) =>
    api
      .post<TokenPair>(`${AUTH}/refresh`, { refresh_token })
      .then((r) => r.data),

  logout: (refresh_token: string) =>
    api.post(`${AUTH}/logout`, { refresh_token }),

  me: () => api.get<User>(`${AUTH}/me`).then((r) => r.data),

  googleAuthUrl: () =>
    api.get<{ url: string }>(`${AUTH}/google`).then((r) => r.data.url),

  githubAuthUrl: () =>
    api.get<{ url: string }>(`${AUTH}/github`).then((r) => r.data.url),
};
