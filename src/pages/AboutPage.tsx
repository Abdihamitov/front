import { AppLayout } from "../components/AppLayout";
import BoyImg from "../assets/boy.jpg";
import GirlImg from "../assets/girl.png";

export default function AboutPage() {
  const features = [
    {
      title: "Изучать национальные игры",
      desc: "Узнавать правила и историю кыргызских игр простым и понятным языком.",
      color: "#2979FF",
    },
    {
      title: "Проходить пошаговое обучение",
      desc: "Осваивать игры через инструкции и интерактивные шаги.",
      color: "#7C6FCD",
    },
    {
      title: "Проходить викторины",
      desc: "Проверять свои знания о национальных играх.",
      color: "#27AE60",
    },
    {
      title: "Соревноваться в рейтинге",
      desc: "Сравнивать свои результаты с другими пользователями.",
      color: "#F39C12",
    },
    {
      title: "Открывать культуру Кыргызстана",
      desc: "Узнавать больше о традициях и национальных играх.",
      color: "#C0392B",
    },
  ];

  return (
    <AppLayout activeId="about">
      <div style={styles.container}>
        {/* Левый большой блок с текстом */}
        <div style={styles.contentBlock}>
          <h2 style={styles.title}>О нас</h2>
          <p style={styles.intro}>
            Это платформа, которая знакомит пользователей с кыргызскими
            национальными играми в интерактивном формате. Изучайте правила и
            историю игр, проходите викторины, зарабатывайте очки и получайте
            достижения. El Oyun делает изучение национальной культуры простым,
            интересным и увлекательным для молодёжи.
          </p>

          <h3 style={styles.subtitle}>Что можно делать в El Oyun?</h3>

          {features.map((f, i) => (
            <div key={i} style={styles.featureRow}>
              <p style={styles.featureTitle}>{f.title}</p>
              <p style={{ ...styles.featureDesc, color: f.color }}>{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Правый блок с героями */}
        <div style={styles.heroBlock}>
          <div style={styles.charCard}>
            <img src={BoyImg} alt="Мальчик" style={styles.charImg} />
          </div>
          <div style={styles.charCard}>
            <img src={GirlImg} alt="Девочка" style={styles.charImg} />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: "flex",
    gap: 40,
    alignItems: "flex-start",
    justifyContent: "flex-start",
  },
  contentBlock: {
    flex: 1,
    background: "#fff",
    borderRadius: 20,
    padding: "36px 40px",
    boxShadow: "0 2px 16px rgba(0,0,0,0.07)",
    textAlign: "left" as const,
  },
  title: {
    margin: "0 0 12px",
    fontSize: 24,
    fontWeight: 800,
    color: "#1A2740",
    textAlign: "left" as const,
  },
  intro: {
    margin: "0 0 24px",
    fontSize: 14,
    color: "#8A9BB0",
    lineHeight: 1.7,
    textAlign: "left" as const,
  },
  subtitle: {
    margin: "0 0 18px",
    fontSize: 16,
    fontWeight: 700,
    color: "#1A2740",
    textAlign: "left" as const,
  },
  featureRow: {
    marginBottom: 16,
    textAlign: "left" as const,
  },
  featureTitle: {
    margin: "0 0 2px",
    fontWeight: 700,
    fontSize: 15,
    color: "#1A2740",
    textAlign: "left" as const,
  },
  featureDesc: {
    margin: 0,
    fontSize: 13,
    lineHeight: 1.5,
    textAlign: "left" as const,
  },
  heroBlock: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    flexShrink: 0,
    width: 180,
  },
  charCard: {
    background: "#F0F5F9",
    borderRadius: 16,
    padding: "16px",
    textAlign: "center",
  },
  charImg: {
    width: "100%",
    maxWidth: 140,
    objectFit: "contain",
  },
};
