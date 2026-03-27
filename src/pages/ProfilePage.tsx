import { AppLayout } from "../components/AppLayout";
import { useAuthStore } from "../store/auth.store";
import { useUserStats } from "../hooks";
import { CircularProgress } from "../components/ui/CircularProgress";
import BoyImg from "../assets/boy.jpg";
import GirlImg from "../assets/girl.png";
import GrandpaImg from "../assets/grandpa.jpg";
import GrandmaImg from "../assets/grandma.jpg";

export default function ProfilePage() {
  const { user } = useAuthStore();
  const { data: stats, isLoading } = useUserStats();

  // Аватар по полу и возрасту
  const avatar =
    user?.gender === "F"
      ? Number(user?.age) >= 20
        ? GrandmaImg
        : GirlImg
      : Number(user?.age) >= 20
        ? GrandpaImg
        : BoyImg;

  const donuts = [
    {
      percentage: stats?.games_learned_pct ?? 75,
      color: "#7C6FCD",
      label: "изученные игры",
    },
    {
      percentage: stats?.quizzes_passed_pct ?? 55,
      color: "#1A2740",
      label: "пройденные QUIZ",
    },
    {
      percentage: stats?.correct_answers_pct ?? 60,
      color: "#27AE60",
      label: "Правильные ответы",
    },
    {
      percentage: 60,
      color: "#27AE60",
      label: "Правильные ответы",
    },
  ];

  const statRows = [
    { icon: "📖", label: "Изучено игр", val: stats?.games_learned ?? 5 },
    { icon: "📋", label: "пройденные quiz", val: stats?.quizzes_passed ?? 8 },
    {
      icon: "✅",
      label: "правильные ответы",
      val: stats?.correct_answers ?? 18,
    },
    { icon: "👥", label: "Ваши друзья", val: stats?.friends_count ?? 6 },
  ];

  const handleInviteFriends = () => {
    navigator.clipboard.writeText(
      `https://eloyun.kg/invite?ref=${user?.username || "user"}`,
    );
    alert("Ссылка для приглашения скопирована!");
  };

  return (
    <AppLayout>
      <div style={styles.wrap}>
        {/* Левая колонка */}
        <div style={styles.left}>
          {/* Шапка профиля */}
          <div style={styles.profileHead}>
            <div style={styles.avatar}>
              {user?.username?.[0]?.toUpperCase() ?? "А"}
            </div>
            <div>
              <h2 style={styles.username}>{user?.username ?? "Айсезим"}</h2>
              <p style={styles.nickname}>nik-name ____________</p>
              <button style={styles.inviteBtn} onClick={handleInviteFriends}>
                пригласить друзей
              </button>
            </div>
          </div>

          {/* Карточка статистики */}
          <div style={styles.statsCard}>
            <div style={styles.donutsGrid}>
              {donuts.map((d, i) => (
                <div key={i} style={styles.donutWrap}>
                  <CircularProgress
                    percentage={d.percentage}
                    color={d.color}
                    label={d.label}
                    size={110}
                  />
                </div>
              ))}
            </div>
            <div style={styles.statsList}>
              {statRows.map((r, i) => (
                <div key={i} style={styles.statRow}>
                  <span style={styles.statIcon}>{r.icon}</span>
                  <div>
                    <p style={styles.statLabel}>{r.label}</p>
                    <p style={styles.statVal}>{isLoading ? "—" : r.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Правая колонка — аватар */}
        <div style={styles.right}>
          <p style={styles.profileTitle}>ваш профиль:</p>
          <div style={styles.charCard}>
            <img src={avatar} alt="avatar" style={styles.charImg} />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  wrap: {
    display: "flex",
    gap: 28,
    alignItems: "flex-start",
  },
  left: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: 24,
  },
  profileHead: {
    display: "flex",
    alignItems: "center",
    gap: 20,
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: "50%",
    background: "#9E4C4C",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 30,
    fontWeight: 700,
    flexShrink: 0,
  },
  username: {
    margin: "0 0 4px",
    fontSize: 22,
    fontWeight: 700,
    color: "#1A2740",
  },
  nickname: {
    margin: "0 0 12px",
    fontSize: 13,
    color: "#8A9BB0",
  },
  inviteBtn: {
    background: "none",
    border: "none",
    color: "#9E4C4C",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    padding: 0,
    fontFamily: "inherit",
    textDecoration: "underline",
  },
  statsCard: {
    background: "#fff",
    borderRadius: 18,
    padding: "24px 28px",
    boxShadow: "0 2px 16px rgba(0,0,0,0.07)",
    display: "flex",
    gap: 28,
    alignItems: "center",
    flexWrap: "wrap" as const,
  },
  donutsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: 20,
  },
  donutWrap: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 6,
  },
  statsList: {
    borderLeft: "1px solid #EDF2F7",
    paddingLeft: 24,
    display: "flex",
    flexDirection: "column",
    gap: 14,
  },
  statRow: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  statIcon: {
    fontSize: 18,
  },
  statLabel: {
    margin: 0,
    fontSize: 11,
    color: "#8A9BB0",
  },
  statVal: {
    margin: 0,
    fontSize: 18,
    fontWeight: 700,
    color: "#1A2740",
  },
  right: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  profileTitle: {
    fontWeight: 700,
    fontSize: 18,
    color: "#1A2740",
    margin: "0 0 12px",
  },
  charCard: {
    background: "#fff",
    borderRadius: 18,
    padding: "20px 16px",
    boxShadow: "0 2px 16px rgba(0,0,0,0.07)",
    textAlign: "center",
  },
  charImg: {
    width: 200,
    objectFit: "contain",
  },
};
