import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppLayout } from "../components/AppLayout";
import { useCourses } from "../hooks";
import { ROUTES } from "../constants";
import { Course, Lesson } from "../types";
import { learningApi } from "../api/services.api";

// ─── Mock data (fallback) ─────────────────────────────────────────────────────

import OordaryshImg from "../assets/games-2.jpg";
import OrdoImg from "../assets/games-1.jpg";
import ArkanImg from "../assets/games-6.jpg";
import KyzKuumaiImg from "../assets/games-4.jpg";
import ToguzImg from "../assets/games-5.jpg";

const MOCK_LESSONS: Lesson[] = [
  {
    id: 1,
    title: "Вопросы про Тогуз коргол",
    duration: "08:34",
    is_completed: true,
    is_locked: false,
  },
  {
    id: 2,
    title: "Вопросы по истории игр",
    duration: "06:47",
    is_completed: false,
    is_locked: true,
  },
  {
    id: 3,
    title: "Логические вопросы",
    duration: "20:32",
    is_completed: false,
    is_locked: true,
  },
  {
    id: 4,
    title: "На сколько% ты Кыргыз?",
    duration: "26:53",
    is_completed: false,
    is_locked: true,
  },
  {
    id: 5,
    title: "Правила построения игр",
    duration: "13:23",
    is_completed: false,
    is_locked: true,
  },
  {
    id: 6,
    title: 'Тест "ЧҮКӨ"',
    duration: "13:23",
    is_completed: false,
    is_locked: true,
  },
];

const MOCK_COURSE: Course = {
  id: 1,
  title: "Изучение национальных игр",
  sections_count: 5,
  duration: "10 min",
  rating: 5.0,
  lessons: MOCK_LESSONS,
};

const MOCK_GAMES = [
  { id: 2, title: "Оодарыш", rating: 4.7, image: OordaryshImg },
  { id: 1, title: "Ордо", rating: 4.7, image: OrdoImg },
  { id: 6, title: "Аркан тартыш", rating: 4.7, image: ArkanImg },
  { id: 4, title: "Кыз куумай", rating: 4.7, image: KyzKuumaiImg },
  { id: 5, title: "Тогуз коргол", rating: 4.7, image: ToguzImg },
];

// ─── Icons ────────────────────────────────────────────────────────────────────

const PlayIcon = ({ filled = false }: { filled?: boolean }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="2"
  >
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);

const LockIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const CheckIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const SectionsIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M4 6h16M4 10h16M4 14h16M4 18h16" />
  </svg>
);

const ClockIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const StarIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="#F6AD55"
    stroke="#F6AD55"
    strokeWidth="1.5"
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

// ─── LearningPage ─────────────────────────────────────────────────────────────

const TABS = ["История", "Инструкция", "Об играх"] as const;
type Tab = (typeof TABS)[number];

export default function LearningPage() {
  const navigate = useNavigate();
  const { data: courses, isLoading } = useCourses();
  const [activeTab, setActiveTab] = useState<Tab>("Об играх");
  const [completingLesson, setCompletingLesson] = useState<number | null>(null);

  // Use first course or fallback to mock
  const course: Course = courses?.[0] ?? MOCK_COURSE;
  const lessons = course.lessons?.length ? course.lessons : MOCK_LESSONS;

  const handleLessonClick = (lesson: Lesson) => {
    if (lesson.is_locked) return;
    navigate(
      ROUTES.LESSON.replace(":courseId", String(course.id)).replace(
        ":lessonId",
        String(lesson.id),
      ),
    );
  };

  const handleCompleteLesson = async (
    courseId: number,
    lessonId: number,
    e: React.MouseEvent,
  ) => {
    e.stopPropagation();
    setCompletingLesson(lessonId);
    try {
      await learningApi.completeLesson(courseId, lessonId);
    } catch {
      // silently ignore – mock env
    } finally {
      setCompletingLesson(null);
    }
  };

  // ── Hero video placeholder ────────────────────────────────────────────────
  const HeroVideo = () => (
    <div style={S.videoWrap}>
      <img src={KyzKuumaiImg} alt="course preview" style={S.videoThumb} />
      {/* Scrubber bar */}
      <div style={S.scrubberRow}>
        <button style={S.playSmall}>
          <PlayIcon />
        </button>
        <div style={S.scrubberTrack}>
          <div style={S.scrubberFill} />
          <div style={S.scrubberHandle} />
        </div>
      </div>
    </div>
  );

  // ── Lessons panel ─────────────────────────────────────────────────────────
  const LessonsPanel = () => (
    <div style={S.panel}>
      <h3 style={S.panelTitle}>Пройдено:</h3>
      <div style={S.lessonList}>
        {lessons.map((lesson) => (
          <div
            key={lesson.id}
            style={{
              ...S.lessonRow,
              cursor: lesson.is_locked ? "default" : "pointer",
              opacity: lesson.is_locked ? 0.75 : 1,
            }}
            onClick={() => handleLessonClick(lesson)}
          >
            {/* Play button */}
            <button
              style={{
                ...S.lessonPlayBtn,
                background: lesson.is_completed ? "#E53E3E" : "#F7F8FA",
                color: lesson.is_completed ? "#fff" : "#9AA5B4",
                border: lesson.is_completed ? "none" : "1.5px solid #E2E8F0",
              }}
              onClick={(e) =>
                !lesson.is_locked &&
                !lesson.is_completed &&
                handleCompleteLesson(course.id, lesson.id, e)
              }
              disabled={lesson.is_locked}
            >
              <PlayIcon filled={lesson.is_completed} />
            </button>

            {/* Title + duration */}
            <div style={S.lessonInfo}>
              <span style={S.lessonTitle}>{lesson.title}</span>
              <span style={S.lessonDuration}>{lesson.duration}</span>
            </div>

            {/* Status icon */}
            <div style={S.lessonStatus}>
              {lesson.is_completed ? (
                <div style={S.completedBadge}>
                  <CheckIcon />
                </div>
              ) : (
                <span style={S.lockIcon}>
                  <LockIcon />
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // ── Tab content ───────────────────────────────────────────────────────────
  const TabContent = () => {
    if (activeTab === "История") {
      return (
        <div style={S.tabContent}>
          <p style={S.tabText}>
            Кыргызские национальные игры имеют богатую историю, уходящую корнями
            в кочевую культуру. Они передавались из поколения в поколение и
            отражают дух, силу и мудрость народа.
          </p>
        </div>
      );
    }
    if (activeTab === "Инструкция") {
      return (
        <div style={S.tabContent}>
          <p style={S.tabText}>
            Для начала обучения выберите урок из списка справа. Пройдите
            видео-урок, ответьте на вопросы и получите очки. Разблокируйте
            следующие уроки по мере прохождения.
          </p>
        </div>
      );
    }
    return (
      <div style={S.tabContent}>
        <h3 style={S.tabHeading}>
          Здесь вы узнаете об истории и возникновении этих игр
        </h3>
        <p style={S.tabText}>
          Изучите правила и историю игр, пройдите викторины (quiz), зарабатывая
          очки и достижения, а также соревнуйтесь с другими игроками в рейтинге!
        </p>

        {/* Game cards row */}
        <div style={S.gamesSection}>
          <div style={S.gamesSectionHeader}>
            <span style={S.gamesSectionTitle}>
              Выберите какую игру хотите изучить?
            </span>
            <button style={S.viewAllBtn} onClick={() => navigate(ROUTES.GAMES)}>
              Просмотр
            </button>
          </div>

          <div style={S.gamesRow}>
            {MOCK_GAMES.map((game) => (
              <div key={game.id} style={S.gameCard}>
                <div style={S.gameImgWrap}>
                  <img src={game.image} alt={game.title} style={S.gameImg} />
                </div>
                <p style={S.gameCardTitle}>{game.title}</p>
                <div style={S.gameCardRating}>
                  <StarIcon />
                  <span style={S.gameRatingText}>{game.rating}</span>
                </div>
                <button
                  style={S.gameBtn}
                  onClick={() => navigate(`/games/${game.id}`)}
                >
                  Изучить ↗
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // ─────────────────────────────────────────────────────────────────────────

  return (
    <AppLayout activeId="learning">
      {isLoading ? (
        <div style={S.loading}>Загрузка курса...</div>
      ) : (
        <div style={S.root}>
          {/* Left column */}
          <div style={S.left}>
            <HeroVideo />

            {/* Meta */}
            <h2 style={S.courseTitle}>{course.title}</h2>
            <div style={S.courseMeta}>
              <span style={S.metaItem}>
                <SectionsIcon />
                {course.sections_count} разделов
              </span>
              <span style={S.metaItem}>
                <ClockIcon />
                {course.duration}
              </span>
              <span style={S.metaItem}>
                <StarIcon />
                {course.rating.toFixed(1)}
              </span>
            </div>

            {/* Tabs */}
            <div style={S.tabBar}>
              {TABS.map((tab) => (
                <button
                  key={tab}
                  style={{
                    ...S.tabBtn,
                    background: activeTab === tab ? "#1A2740" : "transparent",
                    color: activeTab === tab ? "#FFFFFF" : "#5A6A82",
                    fontWeight: activeTab === tab ? 700 : 500,
                  }}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            <TabContent />
          </div>

          {/* Right column */}
          <div style={S.right}>
            <LessonsPanel />
          </div>
        </div>
      )}
    </AppLayout>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const S: { [k: string]: React.CSSProperties } = {
  root: {
    display: "grid",
    gridTemplateColumns: "1fr 380px",
    gap: 28,
    alignItems: "flex-start",
    width: "100%",
  },
  loading: {
    textAlign: "center",
    padding: 64,
    color: "#8A9BB0",
    fontSize: 16,
  },

  // ── Left ──
  left: {
    display: "flex",
    flexDirection: "column",
    gap: 0,
  },

  // ── Video ──
  videoWrap: {
    borderRadius: 16,
    overflow: "hidden",
    background: "#000",
    marginBottom: 20,
    position: "relative",
  },
  videoThumb: {
    width: "100%",
    height: 260,
    objectFit: "cover",
    display: "block",
    opacity: 0.92,
  },
  scrubberRow: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "10px 14px",
    background: "rgba(255,255,255,0.96)",
    backdropFilter: "blur(6px)",
  },
  playSmall: {
    width: 30,
    height: 30,
    borderRadius: "50%",
    background: "#E2E8F0",
    border: "none",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#4A5568",
    flexShrink: 0,
  },
  scrubberTrack: {
    flex: 1,
    height: 4,
    background: "#E2E8F0",
    borderRadius: 4,
    position: "relative",
  },
  scrubberFill: {
    position: "absolute",
    left: 0,
    top: 0,
    height: "100%",
    width: "38%",
    background: "#E53E3E",
    borderRadius: 4,
  },
  scrubberHandle: {
    position: "absolute",
    top: "50%",
    left: "38%",
    transform: "translate(-50%, -50%)",
    width: 12,
    height: 12,
    borderRadius: "50%",
    background: "#E53E3E",
    boxShadow: "0 1px 4px rgba(229,62,62,0.4)",
  },

  // ── Course meta ──
  courseTitle: {
    margin: "0 0 10px",
    fontSize: 22,
    fontWeight: 800,
    color: "#1A2740",
    letterSpacing: "-0.3px",
    fontFamily: "'Georgia', serif",
  },
  courseMeta: {
    display: "flex",
    alignItems: "center",
    gap: 18,
    marginBottom: 18,
  },
  metaItem: {
    display: "flex",
    alignItems: "center",
    gap: 5,
    fontSize: 13,
    color: "#5A6A82",
    fontWeight: 500,
  },

  // ── Tabs ──
  tabBar: {
    display: "flex",
    gap: 6,
    marginBottom: 20,
  },
  tabBtn: {
    padding: "7px 18px",
    borderRadius: 20,
    border: "none",
    fontSize: 13,
    cursor: "pointer",
    transition: "all 0.18s ease",
    fontFamily: "inherit",
  },

  // ── Tab content ──
  tabContent: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  tabHeading: {
    margin: "0 0 6px",
    fontSize: 16,
    fontWeight: 800,
    color: "#1A2740",
    lineHeight: 1.35,
  },
  tabText: {
    margin: 0,
    fontSize: 13,
    color: "#5A6A82",
    lineHeight: 1.6,
  },

  // ── Games section ──
  gamesSection: {
    marginTop: 16,
  },
  gamesSectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  gamesSectionTitle: {
    fontSize: 14,
    fontWeight: 700,
    color: "#1A2740",
  },
  viewAllBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#E53E3E",
    fontSize: 13,
    fontWeight: 600,
    padding: 0,
    fontFamily: "inherit",
  },
  gamesRow: {
    display: "flex",
    gap: 10,
    overflowX: "auto",
    paddingBottom: 6,
  },
  gameCard: {
    flexShrink: 0,
    width: 130,
    borderRadius: 12,
    background: "#FEF9ED",
    overflow: "hidden",
    boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
    display: "flex",
    flexDirection: "column",
    padding: "0 0 10px",
  },
  gameImgWrap: {
    height: 90,
    overflow: "hidden",
    background: "#EDF2F7",
  },
  gameImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },
  gameCardTitle: {
    margin: "8px 10px 4px",
    fontSize: 12,
    fontWeight: 700,
    color: "#1A2740",
  },
  gameCardRating: {
    display: "flex",
    alignItems: "center",
    gap: 3,
    margin: "0 10px 8px",
  },
  gameRatingText: {
    fontSize: 11,
    color: "#5A6A82",
    fontWeight: 500,
  },
  gameBtn: {
    margin: "0 10px",
    background: "#E53E3E",
    color: "#fff",
    border: "none",
    borderRadius: 7,
    padding: "5px 0",
    fontSize: 11,
    fontWeight: 700,
    cursor: "pointer",
    fontFamily: "inherit",
    width: "calc(100% - 20px)",
  },

  // ── Right panel ──
  right: {
    position: "sticky",
    top: 96,
  },
  panel: {
    background: "#FFFFFF",
    borderRadius: 20,
    padding: "22px 20px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
  },
  panelTitle: {
    margin: "0 0 16px",
    fontSize: 18,
    fontWeight: 800,
    color: "#1A2740",
    fontFamily: "'Georgia', serif",
  },
  lessonList: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  lessonRow: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "10px 12px",
    borderRadius: 12,
    background: "#F7F8FA",
    transition: "background 0.15s",
  },
  lessonPlayBtn: {
    width: 36,
    height: 36,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    flexShrink: 0,
    transition: "all 0.18s",
    fontFamily: "inherit",
  },
  lessonInfo: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: 2,
    minWidth: 0,
  },
  lessonTitle: {
    fontSize: 13,
    fontWeight: 600,
    color: "#1A2740",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  lessonDuration: {
    fontSize: 11,
    color: "#9AA5B4",
    fontWeight: 500,
  },
  lessonStatus: {
    flexShrink: 0,
  },
  completedBadge: {
    width: 22,
    height: 22,
    borderRadius: "50%",
    background: "#1A2740",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  lockIcon: {
    color: "#CBD5E0",
    display: "flex",
    alignItems: "center",
  },
};
