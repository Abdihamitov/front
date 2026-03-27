import { useEffect, useState } from "react";
import { useAuthStore } from "../store/auth.store";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../constants";

export default function SplashPage() {
  const navigate = useNavigate();
  const { isAuthenticated, loginAsGuest } = useAuthStore();
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    if (isAuthenticated) navigate(ROUTES.PROFILE, { replace: true });
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, [isAuthenticated]);

  const handleGuest = () => {
    loginAsGuest();
    navigate(ROUTES.GAMES);
  };

  const handleSignIn = () => navigate(ROUTES.SIGN_IN);

  return (
    <div style={styles.root}>
      <div
        style={{
          ...styles.logoWrap,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(-16px)",
        }}
      ></div>

      <h1
        style={{
          ...styles.title,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(24px)",
        }}
      >
        El Oyun!
      </h1>

      <div
        style={{
          ...styles.btnGroup,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(24px)",
        }}
      >
        <button
          style={styles.btnGuest}
          onClick={handleGuest}
          onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) =>
            (e.currentTarget.style.background = "#8B3C3C")
          }
          onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) =>
            (e.currentTarget.style.background = "#9E4C4C")
          }
        >
          Гость
        </button>

        <button
          style={styles.btnSignIn}
          onClick={handleSignIn}
          onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) =>
            (e.currentTarget.style.background = "#f5f5f5")
          }
          onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) =>
            (e.currentTarget.style.background = "transparent")
          }
        >
          Войти
        </button>
      </div>
    </div>
  );
}

const TRANSITION = "all 0.55s cubic-bezier(0.22, 1, 0.36, 1)";

const styles: { [key: string]: React.CSSProperties } = {
  root: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: "100vw",
    height: "100vh",
    background: "#FFFFFF",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 0,
    margin: 0,
    padding: 0,
    overflow: "hidden",
  },

  title: {
    fontFamily: "'Georgia', 'Times New Roman', serif",
    fontSize: "clamp(56px, 8vw, 96px)",
    fontWeight: 400,
    color: "#111111",
    margin: "0 0 56px",
    letterSpacing: "-1px",
    textShadow: "2px 3px 0px rgba(0,0,0,0.18)",
    lineHeight: 1,
    transition: TRANSITION,
    transitionDelay: "100ms",
  },

  btnGroup: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 14,
    width: "100%",
    maxWidth: 340,
    padding: "0 20px",
    transition: TRANSITION,
    transitionDelay: "200ms",
  },

  btnGuest: {
    width: "100%",
    padding: "16px 0",
    background: "#9E4C4C",
    color: "#FFFFFF",
    border: "none",
    borderRadius: 0,
    fontSize: 20,
    fontFamily: "'Georgia', serif",
    fontWeight: 400,
    letterSpacing: "0.02em",
    cursor: "pointer",
    transition: "background 0.2s",
  },

  btnSignIn: {
    width: "100%",
    padding: "14px 0",
    background: "transparent",
    color: "#444444",
    border: "1.5px solid #CCCCCC",
    borderRadius: 0,
    fontSize: 16,
    fontFamily: "'Georgia', serif",
    fontWeight: 400,
    cursor: "pointer",
    transition: "background 0.2s",
  },
};
