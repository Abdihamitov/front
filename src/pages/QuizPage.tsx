import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppLayout } from "../components/AppLayout";
import { useCourses } from "../hooks";
import BgQuiz from "../assets/bg quiz.png";

const MOCK_COURSES = [
  {
    id: 1,
    title: "Кыз куумай",
    desc: "Игра на лошадях, юноша догоняет девушку во время скачки.",
    icon: "🏇",
    color: "#C8F0E8",
    quizId: "kyz-kuumai",
  },
  {
    id: 2,
    title: "Тогуз коргол",
    desc: "Кыргызская стратегическая настольная игра для двух игроков.",
    icon: "♟",
    color: "#C8D8F0",
    quizId: "toguz-korgol",
  },
  {
    id: 3,
    title: "ЧҮКӨ",
    desc: "Игра с косточками — соревнуются в меткости и ловкости.",
    icon: "🎯",
    color: "#F0C8C8",
    quizId: "chuko",
  },
  {
    id: 4,
    title: "Ат чабыш",
    desc: "Кыргызские конные скачки на длинную дистанцию.",
    icon: "🐎",
    color: "#D8C8F0",
    quizId: "at-chabysh",
  },
  {
    id: 5,
    title: "В общем",
    desc: "Задания для проверки мышления и логики.",
    icon: "🧠",
    color: "#C8F0C8",
    quizId: "general",
  },
  {
    id: 6,
    title: "Тест на логику",
    desc: "Задания для проверки мышления и логики.",
    icon: "💡",
    color: "#F0E8C8",
    quizId: "logic",
  },
  {
    id: 7,
    title: "IQ тест",
    desc: "Тест для оценки уровня интеллекта и логического мышления.",
    icon: "🎧",
    color: "#C8D0F8",
    quizId: "iq",
  },
];

export default function QuizPage() {
  const navigate = useNavigate();
  const { data: courses, isLoading } = useCourses();
  const [hovered, setHovered] = useState<number | null>(null);

  const list = courses?.length ? courses : MOCK_COURSES;

  const handleStartQuiz = (quizId: string) => {
    navigate(`/quiz/${quizId}`);
  };

  return (
    <AppLayout activeId="quiz">
      <div style={styles.container}>
        {isLoading ? (
          <div style={styles.loading}>Загрузка квизов...</div>
        ) : (
          <div style={styles.grid}>
            {list.map((course, i) => {
              const mock = MOCK_COURSES[i] ?? MOCK_COURSES[0];
              return (
                <div
                  key={course.id}
                  style={{
                    ...styles.card,
                    background: mock.color,
                    transform:
                      hovered === course.id ? "translateY(-4px)" : "none",
                  }}
                  onClick={() => handleStartQuiz(mock.quizId)}
                  onMouseEnter={() => setHovered(course.id)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <div style={styles.iconWrap}>{mock.icon}</div>
                  <h3 style={styles.cardTitle}>{course.title}</h3>
                  <p style={styles.cardDesc}>
                    {course.description ?? mock.desc}
                  </p>
                  <span style={styles.startLink}>Пройти квиз →</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    width: "100%",
    minHeight: "calc(100vh - 64px)",
    backgroundImage: `url(${BgQuiz})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  loading: {
    textAlign: "center",
    padding: 64,
    color: "#fff",
    fontSize: 16,
    background: "rgba(0,0,0,0.5)",
    borderRadius: 12,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 18,
    maxWidth: 1200,
    width: "100%",
    margin: "0 auto",
    padding: "0 20px",
  },
  card: {
    borderRadius: 14,
    padding: "20px 22px",
    cursor: "pointer",
    transition: "transform 0.2s, box-shadow 0.2s",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.55)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 20,
    marginBottom: 12,
  },
  cardTitle: {
    margin: "0 0 6px",
    fontSize: 16,
    fontWeight: 700,
    color: "#1A2740",
  },
  cardDesc: {
    margin: "0 0 14px",
    fontSize: 13,
    color: "#4A5568",
    lineHeight: 1.55,
  },
  startLink: {
    fontSize: 13,
    fontWeight: 700,
    color: "#C0392B",
  },
};
