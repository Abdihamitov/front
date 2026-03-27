import { lazy, Suspense } from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
  Outlet,
} from "react-router-dom";
import { ROUTES } from "../constants";
import { useAuthStore } from "../store/auth.store";

// ─── pages ──────────────────────────────────────────────────────────────––––––––

const SplashPage = lazy(() => import("../pages/SplashPage"));
const SignInPage = lazy(() => import("../pages/SignInPage"));
const RegisterPage = lazy(() => import("../pages/RegisterPage"));
const ProfilePage = lazy(() => import("../pages/ProfilePage"));
const AboutPage = lazy(() => import("../pages/AboutPage"));
const SettingsPage = lazy(() => import("../pages/SettingsPage"));
const GamesPage = lazy(() => import("../pages/GamesPage"));
const QuizDetailPage = lazy(() => import("../pages/QuizDetailPage"));
const GameModePage = lazy(() => import("../pages/GameModePage"));
const GameLobbyPage = lazy(() => import("../pages/GameLobbyPage"));
const LearningPage = lazy(() => import("../pages/LearningPage"));
const LessonPage = lazy(() => import("../pages/LessonPage"));
const QuizPage = lazy(() => import("../pages/QuizPage"));
const CompetitionsPage = lazy(() => import("../pages/CompetitionsPage"));

// ─── Guards ───────────────────────────────────────────────────────────────────

function PrivateRoute() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  return isAuthenticated ? (
    <Outlet />
  ) : (
    <Navigate to={ROUTES.SIGN_IN} replace />
  );
}

function PublicOnlyRoute() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  return isAuthenticated ? (
    <Navigate to={ROUTES.PROFILE} replace />
  ) : (
    <Outlet />
  );
}

// ─── Loading fallback ─────────────────────────────────────────────────────────

function PageLoader() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        background: "linear-gradient(180deg, #b8d4e8 0%, #dce9f5 100%)",
      }}
    >
      <span style={{ fontSize: 32, fontWeight: 700, color: "#2979FF" }}>
        El Oyun
      </span>
    </div>
  );
}

// ─── Router config ────────────────────────────────────────────────────────────

const router = createBrowserRouter([
  {
    element: <PublicOnlyRoute />,
    children: [
      { path: ROUTES.SPLASH, element: <SplashPage /> },
      { path: ROUTES.SIGN_IN, element: <SignInPage /> },
      { path: ROUTES.REGISTER, element: <RegisterPage /> },
      { path: ROUTES.ABOUT, element: <AboutPage /> },
      { path: ROUTES.SETTINGS, element: <SettingsPage /> },
      { path: ROUTES.GAMES, element: <GamesPage /> },
      { path: "/quiz/:quizId", element: <QuizDetailPage /> },
      { path: ROUTES.GAME_MODE, element: <GameModePage /> },
      { path: ROUTES.QUIZ, element: <QuizPage /> },
      { path: ROUTES.LESSON, element: <LessonPage /> },
      { path: ROUTES.LEARNING, element: <LearningPage /> },
      { path: ROUTES.COMPETITIONS, element: <CompetitionsPage /> },
      { path: ROUTES.GAME_LOBBY, element: <GameLobbyPage /> },
      { path: ROUTES.PROFILE, element: <ProfilePage /> },
    ],
  },

  {
    path: "/",
    element: <Navigate to={ROUTES.SPLASH} replace />,
  },

  {
    path: "*",
    element: <Navigate to={ROUTES.SPLASH} replace />,
  },
]);

// Временно закомментил PrivateRoute
// const router = createBrowserRouter([
//   {
//     path: ROUTES.PROFILE,
//     element: <ProfilePage />,
//   },
//   {
//     path: ROUTES.SPLASH,
//     element: <SplashPage />,
//   },
//   {
//     path: ROUTES.SIGN_IN,
//     element: <SignInPage />,
//   },
//   {
//     path: ROUTES.REGISTER,
//     element: <RegisterPage />,
//   },
//   // Fallback
//   { path: "*", element: <Navigate to={ROUTES.SPLASH} replace /> },
// ]);

// ─── Export ───────────────────────────────────────────────────────────────────

export function AppRouter() {
  return (
    <Suspense fallback={<PageLoader />}>
      <RouterProvider router={router} />
    </Suspense>
  );
}
