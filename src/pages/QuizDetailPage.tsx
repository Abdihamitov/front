import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { AppLayout } from "../components/AppLayout";
import BgQuiz from "../assets/bg quiz.png";

interface Question {
  id: number;
  text: string;
  options: string[];
  correct: number;
}

const MOCK_QUIZZES: Record<string, { title: string; questions: Question[] }> = {
  general: {
    title: "general",
    questions: [
      {
        id: 1,
        text: "Игра где игроки выбивают альчики?",
        options: ["Ордо", "Тогуз коргоол", "Көк-Бөрү", "Кыз куумай"],
        correct: 0,
      },
      {
        id: 2,
        text: "Сколько игроков участвует в игре 'Көк-Бөрү'?",
        options: ["2", "4", "6", "8"],
        correct: 2,
      },
      {
        id: 3,
        text: "Что такое 'альчики'?",
        options: ["Монеты", "Кости овец", "Камни", "Деревянные палочки"],
        correct: 1,
      },
      {
        id: 4,
        text: "Какая игра является национальной настольной игрой?",
        options: ["Ордо", "Тогуз коргоол", "Көк-Бөрү", "Кыз куумай"],
        correct: 1,
      },
      {
        id: 5,
        text: "В какой игре используется козел?",
        options: ["Ордо", "Тогуз коргоол", "Көк-Бөрү", "Кыз куумай"],
        correct: 2,
      },
      {
        id: 6,
        text: "Что означает 'Кыз куумай'?",
        options: [
          "Догони девушку",
          "Борьба на лошадях",
          "Игра в кости",
          "Скачки",
        ],
        correct: 0,
      },
      {
        id: 7,
        text: "Сколько лунок в игре 'Тогуз коргоол'?",
        options: ["7", "8", "9", "10"],
        correct: 2,
      },
    ],
  },
};

export default function QuizDetailPage() {
  const { quizId } = useParams<{ quizId: string }>();
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const quiz = MOCK_QUIZZES[quizId || ""] || MOCK_QUIZZES.general;

  const { title, questions } = quiz;
  const currentQ = questions[currentQuestion];

  const handleAnswer = (optionIndex: number) => {
    setSelectedAnswer(optionIndex);
    if (optionIndex === currentQ.correct) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestion + 1 < questions.length) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        setShowResult(true);
      }
    }, 500);
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
  };

  if (showResult) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <AppLayout activeId="quiz">
        <div style={styles.resultContainer}>
          <div style={styles.resultCard}>
            <h2 style={styles.resultTitle}>Результат квиза</h2>
            <p style={styles.resultQuizTitle}>{title}</p>
            <div style={styles.scoreCircle}>
              <span style={styles.scoreNumber}>{score}</span>
              <span style={styles.scoreTotal}>/{questions.length}</span>
            </div>
            <p style={styles.percentage}>{percentage}%</p>
            <button style={styles.restartBtn} onClick={handleRestart}>
              Пройти заново
            </button>
            <button style={styles.backBtn} onClick={() => navigate("/quiz")}>
              К списку квизов
            </button>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout activeId="quiz">
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={styles.questionSection}>
            <p style={styles.questionText}>{currentQ.text}</p>
            <p style={styles.questionCounter}>
              Вопрос {currentQuestion + 1} / {questions.length}
            </p>
          </div>

          <div style={styles.options}>
            {currentQ.options.map((option, index) => (
              <button
                key={index}
                style={{
                  ...styles.optionBtn,
                  ...(selectedAnswer !== null && index === currentQ.correct
                    ? styles.correctOption
                    : {}),
                  ...(selectedAnswer === index && index !== currentQ.correct
                    ? styles.wrongOption
                    : {}),
                }}
                onClick={() => handleAnswer(index)}
                disabled={selectedAnswer !== null}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "calc(100vh - 64px)",
    padding: "40px",
    backgroundImage: `url(${BgQuiz})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  },
  card: {
    background: "#fff",
    borderRadius: 24,
    padding: "48px 56px",
    maxWidth: 700,
    width: "100%",
    boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
  },
  questionSection: {
    marginBottom: 40,
    textAlign: "center",
  },
  questionText: {
    fontSize: 28,
    fontWeight: 600,
    color: "#1A2740",
    marginBottom: 16,
    lineHeight: 1.4,
  },
  questionCounter: {
    fontSize: 14,
    color: "#8A9BB0",
  },
  options: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  optionBtn: {
    padding: "16px 24px",
    background: "#F5F7FA",
    border: "1px solid #E2E8F0",
    borderRadius: 12,
    fontSize: 16,
    fontWeight: 500,
    cursor: "pointer",
    transition: "all 0.2s",
    textAlign: "left",
    color: "#1A2740",
    fontFamily: "inherit",
  },
  correctOption: {
    background: "#27AE60",
    color: "#fff",
    borderColor: "#27AE60",
  },
  wrongOption: {
    background: "#E74C3C",
    color: "#fff",
    borderColor: "#E74C3C",
  },
  resultContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "calc(100vh - 64px)",
    padding: "40px",
    backgroundImage: `url(${BgQuiz})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  },
  resultCard: {
    background: "#fff",
    borderRadius: 24,
    padding: "48px",
    maxWidth: 500,
    width: "100%",
    textAlign: "center",
    boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: 700,
    color: "#1A2740",
    marginBottom: 8,
  },
  resultQuizTitle: {
    fontSize: 16,
    color: "#8A9BB0",
    marginBottom: 24,
  },
  scoreCircle: {
    width: 120,
    height: 120,
    borderRadius: "50%",
    background: "#F5F7FA",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 16px",
  },
  scoreNumber: {
    fontSize: 48,
    fontWeight: 700,
    color: "#9E4C4C",
  },
  scoreTotal: {
    fontSize: 24,
    color: "#8A9BB0",
  },
  percentage: {
    fontSize: 18,
    color: "#1A2740",
    marginBottom: 32,
  },
  restartBtn: {
    width: "100%",
    padding: "14px",
    background: "#9E4C4C",
    color: "#fff",
    border: "none",
    borderRadius: 12,
    fontSize: 16,
    fontWeight: 600,
    cursor: "pointer",
    marginBottom: 12,
  },
  backBtn: {
    width: "100%",
    padding: "14px",
    background: "transparent",
    color: "#9E4C4C",
    border: "1px solid #9E4C4C",
    borderRadius: 12,
    fontSize: 16,
    fontWeight: 600,
    cursor: "pointer",
  },
  notFound: {
    textAlign: "center",
    padding: 64,
  },
};
