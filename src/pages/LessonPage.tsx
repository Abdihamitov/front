import { useNavigate, useParams } from "react-router-dom";
import { AppLayout } from "../components/AppLayout";
import { useCourse } from "../hooks";
import { learningApi } from "../api/services.api";
import { Lesson } from "../types";
import { useState } from "react";

// ─── Mock lesson content (keyed by lesson id) ─────────────────────────────────

import ArkanImg from "../assets/games-6.jpg";
import OordaryshImg from "../assets/games-2.jpg";
import OrdoImg from "../assets/games-1.jpg";
import AtChabyshImg from "../assets/games-3.jpg";
import KyzKuumaiImg from "../assets/games-4.jpg";
import ToguzImg from "../assets/games-5.jpg";

interface LessonContent {
  image: string;
  leftTitle: string;
  leftBullets: string[];
  rightTitle: string;
  rightIntro?: string;
  rightBullets: string[];
  rightOutro?: string;
}

const LESSON_CONTENT: Record<number, LessonContent> = {
  1: {
    image: ToguzImg,
    leftTitle: "Тактические хитрости:",
    leftBullets: [
      "Ритм: Команды часто используют выкрики (например, «Бир, эки, үч!»), чтобы дергать канат одновременно. Один общий рывок сильнее, чем постоянное, но хаотичное натяжение.",
      "Центр тяжести: Опытные игроки отклоняются назад, почти ложась спиной, и упираются ногами в землю под углом, чтобы использовать не только силу рук, но и массу всего тела.",
    ],
    rightTitle: "Важные правила и тактика",
    rightIntro:
      "Чтобы игра была честной и безопасной, существуют строгие ограничения:",
    rightBullets: [
      "Никаких узлов: Нельзя наматывать канат на руки (это опасно, можно получить травму).",
      "Запрет на упоры: Нельзя выкапывать ямки для ног в земле или упираться в камни, если это не оговорено заранее.",
      "Посадка: Нельзя садиться на землю. Если игрок упал, он должен немедленно подняться, иначе команде могут засчитать поражение за пассивную защиту.",
    ],
    rightOutro: undefined,
  },
  2: {
    image: OrdoImg,
    leftTitle: "История игры Ордо:",
    leftBullets: [
      "Ордо — одна из древнейших стратегических игр кыргызов, уходящая корнями в кочевую культуру.",
      "Игра символизирует атаку на ставку хана: игроки метают кости, стараясь выбить «хана» — центральную фигуру.",
    ],
    rightTitle: "Условия победы",
    rightIntro: "Победа присуждается игроку, если он:",
    rightBullets: [
      "Первым выбивает центральную фигуру («хана») за пределы круга.",
      "Набирает наибольшее количество очков по итогам всех раундов.",
    ],
    rightOutro:
      "Обычно играют до трёх побед, меняясь порядком броска после каждого раунда.",
  },
  3: {
    image: ArkanImg,
    leftTitle: "Тактические хитрости:",
    leftBullets: [
      "Ритм: Команды часто используют выкрики (например, «Бир, эки, үч!»), чтобы дергать канат одновременно. Один общий рывок сильнее, чем постоянное, но хаотичное натяжение.",
      "Центр тяжести: Опытные игроки отклоняются назад, почти ложась спиной, и упираются ногами в землю под углом, чтобы использовать не только силу рук, но и массу всего тела.",
    ],
    rightTitle: "Важные правила и тактика",
    rightIntro:
      "Чтобы игра была честной и безопасной, существуют строгие ограничения:",
    rightBullets: [
      "Никаких узлов: Нельзя наматывать канат на руки (это опасно, можно получить травму).",
      "Запрет на упоры: Нельзя выкапывать ямки для ног в земле или упираться в камни, если это не оговорено заранее.",
      "Посадка: Нельзя садиться на землю. Если игрок упал, он должен немедленно подняться, иначе команде могут засчитать поражение за пассивную защиту.",
    ],
    rightOutro:
      "Обычно играют до двух или трех побед (сетов), меняясь сторонами после каждого раунда.",
  },
  4: {
    image: KyzKuumaiImg,
    leftTitle: "Об игре «Кыз куумай»:",
    leftBullets: [
      "«Кыз куумай» переводится как «догони девушку» — это конная игра, в которой юноша должен догнать девушку верхом на лошади.",
      "Если юноша не догоняет девушку до финиша, она имеет право ударить его камчой (плетью) на обратном пути.",
    ],
    rightTitle: "Условия победы",
    rightIntro: "Победа определяется следующим образом:",
    rightBullets: [
      "Юноша побеждает, если догоняет девушку раньше финишной черты.",
      "Девушка побеждает, если финишировала первой, и получает право символически наказать соперника.",
    ],
    rightOutro: "Игра проводится на традиционных праздниках и фестивалях.",
  },
  5: {
    image: ToguzImg,
    leftTitle: "Правила построения игр:",
    leftBullets: [
      "Каждая национальная игра строится на традиционных правилах, передаваемых из поколения в поколение.",
      "Правила разрабатывались с учётом физических и стратегических особенностей кочевого образа жизни.",
    ],
    rightTitle: "Основные принципы",
    rightIntro: "При построении игры соблюдаются:",
    rightBullets: [
      "Честность: все участники должны соблюдать правила без исключений.",
      "Уважение: к сопернику, судьям и зрителям.",
      "Традиции: сохранение исторических элементов игры.",
    ],
    rightOutro: "Соблюдение правил — залог сохранения культурного наследия.",
  },
  6: {
    image: OordaryshImg,
    leftTitle: 'О тесте "ЧҮКӨ":',
    leftBullets: [
      "«Чүкө» — традиционная кыргызская игра с бараньими косточками (альчиками).",
      "Игроки метают биту (обычно крупную кость или металлический аналог) в кучку альчиков, стараясь выбить как можно больше.",
    ],
    rightTitle: "Условия победы",
    rightIntro: "Победитель определяется по количеству выбитых альчиков:",
    rightBullets: [
      "Побеждает тот, кто набрал наибольшее количество выбитых косточек.",
      "При ничейном счёте проводится дополнительный раунд.",
    ],
    rightOutro:
      "Игра развивает меткость, концентрацию и стратегическое мышление.",
  },
};

const DEFAULT_CONTENT: LessonContent = {
  image: ArkanImg,
  leftTitle: "Тактические хитрости:",
  leftBullets: [
    "Ритм: Команды часто используют выкрики (например, «Бир, эки, үч!»), чтобы дергать канат одновременно.",
    "Центр тяжести: Опытные игроки отклоняются назад и упираются ногами в землю под углом.",
  ],
  rightTitle: "Важные правила и тактика",
  rightIntro:
    "Чтобы игра была честной и безопасной, существуют строгие ограничения:",
  rightBullets: [
    "Никаких узлов: Нельзя наматывать канат на руки.",
    "Запрет на упоры: Нельзя выкапывать ямки для ног в земле.",
    "Посадка: Нельзя садиться на землю во время игры.",
  ],
  rightOutro:
    "Обычно играют до двух или трёх побед (сетов), меняясь сторонами после каждого раунда.",
};

// ─── LessonPage ───────────────────────────────────────────────────────────────

export default function LessonPage() {
  const navigate = useNavigate();
  const { courseId, lessonId } = useParams<{
    courseId: string;
    lessonId: string;
  }>();
  const cId = Number(courseId ?? 1);
  const lId = Number(lessonId ?? 1);

  const { data: course, isLoading } = useCourse(cId);
  const [completing, setCompleting] = useState(false);
  const [completed, setCompleted] = useState(false);

  const lesson: Lesson | undefined = course?.lessons?.find((l) => l.id === lId);
  const content: LessonContent = LESSON_CONTENT[lId] ?? DEFAULT_CONTENT;

  const handleComplete = async () => {
    if (completing || completed) return;
    setCompleting(true);
    try {
      await learningApi.completeLesson(cId, lId);
      setCompleted(true);
    } catch {
      // silently ignore in mock env
      setCompleted(true);
    } finally {
      setCompleting(false);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <AppLayout activeId="learning">
      {isLoading ? (
        <div style={S.loading}>Загрузка урока...</div>
      ) : (
        <div style={S.root}>
          {/* ── Left column ── */}
          <div style={S.left}>
            {/* Image */}
            <div style={S.imgWrap}>
              <img
                src={content.image}
                alt={lesson?.title ?? "урок"}
                style={S.img}
              />
            </div>

            {/* Left text block */}
            <div style={S.textBlock}>
              <h3 style={S.blockTitle}>{content.leftTitle}</h3>
              <ul style={S.bulletList}>
                {content.leftBullets.map((b, i) => (
                  <li key={i} style={S.bulletItem}>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ── Divider ── */}
          <div style={S.divider} />

          {/* ── Right column ── */}
          <div style={S.right}>
            {/* Back button */}
            <button style={S.backBtn} onClick={handleBack}>
              назад
            </button>

            {/* Right text block */}
            <div style={S.textBlock}>
              <h3 style={{ ...S.blockTitle, fontSize: 17 }}>
                {content.rightTitle}
              </h3>
              {content.rightIntro && (
                <p style={S.introText}>{content.rightIntro}</p>
              )}
              <ul style={S.bulletList}>
                {content.rightBullets.map((b, i) => (
                  <li key={i} style={S.bulletItem}>
                    {b}
                  </li>
                ))}
              </ul>
              {content.rightOutro && (
                <p style={{ ...S.introText, marginTop: 16 }}>
                  {content.rightOutro}
                </p>
              )}
            </div>

            {/* Complete button */}
            <button
              style={{
                ...S.completeBtn,
                background: completed ? "#38A169" : "#3182CE",
                opacity: completing ? 0.7 : 1,
              }}
              onClick={handleComplete}
              disabled={completing || completed}
            >
              {completed
                ? "✓ Урок пройден"
                : completing
                  ? "Сохраняем..."
                  : "Отметить как пройденный"}
            </button>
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
    gridTemplateColumns: "1fr 3px 1fr",
    gap: 0,
    minHeight: "calc(100vh - 64px - 64px)",
    alignItems: "flex-start",
  },
  loading: {
    textAlign: "center",
    padding: 64,
    color: "#8A9BB0",
    fontSize: 16,
  },

  // ── Left ──
  left: {
    paddingRight: 36,
    display: "flex",
    flexDirection: "column",
    gap: 28,
  },
  imgWrap: {
    borderRadius: 16,
    overflow: "hidden",
    boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
    background: "#EDF2F7",
  },
  img: {
    width: "100%",
    height: 280,
    objectFit: "cover",
    display: "block",
  },

  // ── Divider ──
  divider: {
    width: 2,
    alignSelf: "stretch",
    background:
      "linear-gradient(180deg, transparent 0%, #F6AD55 20%, #F6AD55 80%, transparent 100%)",
    borderRadius: 2,
    margin: "0 8px",
  },

  // ── Right ──
  right: {
    paddingLeft: 36,
    display: "flex",
    flexDirection: "column",
    gap: 24,
    position: "relative",
  },
  backBtn: {
    alignSelf: "flex-end",
    background: "#3182CE",
    color: "#fff",
    border: "none",
    borderRadius: 14,
    padding: "14px 36px",
    fontSize: 18,
    fontWeight: 700,
    cursor: "pointer",
    fontFamily: "inherit",
    boxShadow: "0 4px 14px rgba(49,130,206,0.35)",
    transition: "transform 0.15s, box-shadow 0.15s",
    letterSpacing: "0.02em",
  },

  // ── Shared text ──
  textBlock: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  blockTitle: {
    margin: 0,
    fontSize: 16,
    fontWeight: 800,
    color: "#1A2740",
    lineHeight: 1.4,
    fontFamily: "'Georgia', serif",
  },
  introText: {
    margin: 0,
    fontSize: 14,
    color: "#2D3748",
    lineHeight: 1.65,
    fontWeight: 500,
  },
  bulletList: {
    margin: 0,
    paddingLeft: 20,
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  bulletItem: {
    fontSize: 14,
    color: "#2D3748",
    lineHeight: 1.65,
    fontWeight: 500,
  },

  // ── Complete btn ──
  completeBtn: {
    marginTop: "auto",
    padding: "12px 24px",
    border: "none",
    borderRadius: 12,
    color: "#fff",
    fontSize: 14,
    fontWeight: 700,
    cursor: "pointer",
    fontFamily: "inherit",
    transition: "background 0.2s, opacity 0.2s",
    alignSelf: "flex-start",
    boxShadow: "0 4px 14px rgba(49,130,206,0.25)",
  },
};
