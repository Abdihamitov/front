import { useNavigate, useParams } from "react-router-dom";
import { AppLayout } from "../components/AppLayout";
import { useGameFlowStore } from "../store";
import { lobbyApi } from "../api/services.api";

export default function GameModePage() {
  const navigate = useNavigate();
  const { id: gameId } = useParams();
  const { setPlayMode } = useGameFlowStore();

  const handleSolo = () => {
    setPlayMode("solo");
    navigate(`/quiz`);
  };

  const handleMultiplayer = async () => {
    setPlayMode("multiplayer");
    navigate(`/games/${gameId}/lobby`);
  };

  return (
    <AppLayout activeId="games">
      <div style={S.wrap}>
        {/* Затемнённый фон с петроглифами */}
        <div style={S.overlay} />

        <div style={S.content}>
          <div style={S.questionCard}>
            <h2 style={S.question}>Как вы будете играть?</h2>
          </div>

          <div style={S.btns}>
            <button style={S.btnRed} onClick={handleSolo}>
              Один
            </button>
            <button style={S.btnBlue} onClick={handleMultiplayer}>
              С соперником
            </button>
          </div>

          <button style={S.backBtn} onClick={() => navigate(-1)}>
            ← Назад
          </button>
        </div>
      </div>
    </AppLayout>
  );
}

const S = {
  wrap: {
    minHeight: "72vh",
    backgroundImage:
      "url(https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200)",
    backgroundSize: "cover",
    backgroundPosition: "center",
    borderRadius: 18,
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  overlay: {
    position: "absolute",
    inset: 0,
    background: "rgba(58,38,22,0.72)",
  },
  content: {
    position: "relative",
    zIndex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 20,
    width: "100%",
    maxWidth: 500,
    padding: "0 20px",
  },
  questionCard: {
    background: "#fff",
    borderRadius: 14,
    padding: "18px 48px",
    textAlign: "center",
    boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
    width: "100%",
  },
  question: { margin: 0, fontSize: 26, fontWeight: 800, color: "#1A2740" },
  btns: { display: "flex", flexDirection: "column", gap: 14, width: "100%" },
  btnRed: {
    width: "100%",
    padding: "18px",
    background: "#8B2E2E",
    color: "#fff",
    border: "none",
    borderRadius: 12,
    fontSize: 22,
    fontWeight: 700,
    cursor: "pointer",
    fontFamily: "inherit",
    transition: "opacity 0.15s",
  },
  btnBlue: {
    width: "100%",
    padding: "18px",
    background: "#2979FF",
    color: "#fff",
    border: "none",
    borderRadius: 12,
    fontSize: 22,
    fontWeight: 700,
    cursor: "pointer",
    fontFamily: "inherit",
    transition: "opacity 0.15s",
  },
  backBtn: {
    background: "none",
    border: "none",
    color: "#fff",
    fontSize: 15,
    fontWeight: 600,
    cursor: "pointer",
    marginTop: 8,
    opacity: 0.8,
  },
};
