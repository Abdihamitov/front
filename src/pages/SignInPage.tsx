import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/auth.store";
import { ROUTES } from "../constants";
import BoyImg from "../assets/boy.jpg";
import Logo from "../assets/logo.jpg";

const BOY_SRC = BoyImg;
const LOGO_SRC = Logo;

export default function SignInPage() {
  const navigate = useNavigate();
  const { login, isLoading, error, clearError } = useAuthStore();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async () => {
    if (!username.trim() || !password.trim()) return;
    clearError();
    try {
      await login({ username: username.trim(), password });
      navigate(ROUTES.PROFILE, { replace: true });
    } catch {}
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  };

  const handleGoogle = async () => {
    const { authApi } = await import("../api/auth.api");
    const url = await authApi.googleAuthUrl();
    window.location.href = url;
  };

  return (
    <div style={S.root}>
      <div style={S.card}>
        {/* ── LEFT: персонаж ─────────────────────────────── */}
        <div style={S.leftPanel}>
          <div style={S.charWrap}>
            <img src={BOY_SRC} alt="El Oyun character" style={S.charImg} />
          </div>
        </div>

        {/* ── RIGHT: форма ───────────────────────────────── */}
        <div style={S.rightPanel}>
          {/* Заголовок */}
          <div style={S.titleRow}>
            <h1 style={S.title}>
              Добро пожаловать в<br />
              El Oyun!
            </h1>
            <div style={{ marginTop: 4 }}>
              <img
                src={LOGO_SRC}
                alt="logo"
                style={{ width: 32, height: 32, transform: "rotate(90deg)" }}
              />
            </div>
          </div>
          <p style={S.subtitle}>Для продолжения войдите в свой аккаунт.</p>

          {/* Ошибка */}
          {error && <div style={S.errorBox}>{error}</div>}

          {/* Поле: имя пользователя */}
          <div style={S.fieldWrap}>
            <label style={S.label}>Имя пользователя</label>
            <div style={S.inputWrap}>
              <span style={S.inputIcon}>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#A0AEC0"
                  strokeWidth="2"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </span>
              <input
                style={{
                  ...S.input,
                  borderColor: error ? "#FC8181" : "#E2E8F0",
                }}
                placeholder="Введите своё имя пользователя"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyDown={handleKeyDown}
                autoComplete="username"
              />
            </div>
          </div>

          {/* Поле: пароль */}
          <div style={S.fieldWrap}>
            <label style={S.label}>Пароль</label>
            <div style={S.inputWrap}>
              <span style={S.inputIcon}>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#A0AEC0"
                  strokeWidth="2"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </span>
              <input
                style={{
                  ...S.input,
                  borderColor: error ? "#FC8181" : "#E2E8F0",
                  paddingRight: 44,
                }}
                placeholder="Введите свой пароль"
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={handleKeyDown}
                autoComplete="current-password"
              />
              <button
                style={S.eyeBtn}
                onClick={() => setShowPass((p) => !p)}
                tabIndex={-1}
                type="button"
              >
                {showPass ? "🙈" : "👁"}
              </button>
            </div>

            <div style={S.rememberRow}>
              <label style={S.rememberLabel}>
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  style={{ marginRight: 6, accentColor: "#2979FF" }}
                />
                Не выходить из системы
              </label>
              <span style={S.forgotLink} onClick={() => {}}>
                Забыли пароль?
              </span>
            </div>
          </div>

          {/* Кнопка войти */}
          <button
            style={{ ...S.btnPrimary, opacity: isLoading ? 0.7 : 1 }}
            onClick={handleSubmit}
            disabled={isLoading || !username || !password}
          >
            {isLoading ? (
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                }}
              >
                <span style={S.spinner} /> Входим...
              </span>
            ) : (
              "Войти"
            )}
          </button>

          <div style={S.divider}>
            <span style={S.dividerLine} />
            <span style={S.dividerText}>or</span>
            <span style={S.dividerLine} />
          </div>

          {/* Создать аккаунт */}
          <button style={S.btnCreate} onClick={() => navigate(ROUTES.REGISTER)}>
            Создать аккаунт
          </button>

          {/* OAuth кнопки */}
          <div style={S.oauthRow}>
            <button style={S.btnOauth} onClick={handleGoogle}>
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Sign In with Google
            </button>
            <button style={S.btnOauth}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              Sign In with Apple
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── STYLES ─────────────────────────────────────────────────────────────────── */
const S: { [key: string]: React.CSSProperties } = {
  root: {
    minHeight: "100vh",
    background:
      "linear-gradient(135deg, #4A9EE8 0%, #6BB8F0 40%, #B8D8F4 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    fontFamily: "'Segoe UI', system-ui, sans-serif",
  },

  card: {
    background: "#FFFFFF",
    borderRadius: 24,
    overflow: "hidden",
    display: "flex",
    maxWidth: 860,
    width: "100%",
    boxShadow: "0 24px 64px rgba(0,0,0,0.18)",
    minHeight: 560,
  },

  leftPanel: {
    width: 320,
    flexShrink: 0,
    background: "#EFF5FA",
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "center",
    overflow: "hidden",
  },
  charWrap: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    paddingTop: 32,
  },
  charImg: {
    width: 260,
    objectFit: "contain" as const,
    display: "block",
  },

  rightPanel: {
    flex: 1,
    padding: "44px 40px 36px",
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "center",
  },

  titleRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: 10,
    marginBottom: 6,
  },
  title: {
    margin: 0,
    fontSize: 26,
    fontWeight: 800,
    color: "#1A2740",
    lineHeight: 1.25,
    letterSpacing: "-0.3px",
  },
  subtitle: {
    margin: "0 0 24px",
    fontSize: 13,
    color: "#8A9BB0",
  },

  errorBox: {
    background: "#FEE2E2",
    color: "#C53030",
    borderRadius: 8,
    padding: "10px 14px",
    fontSize: 13,
    marginBottom: 16,
    border: "1px solid #FCA5A5",
  },

  fieldWrap: {
    marginBottom: 18,
  },
  label: {
    display: "block",
    fontSize: 13,
    fontWeight: 600,
    color: "#1A2740",
    marginBottom: 7,
  },
  inputWrap: {
    position: "relative" as const,
  },
  inputIcon: {
    position: "absolute" as const,
    left: 12,
    top: "50%",
    transform: "translateY(-50%)",
    display: "flex",
    alignItems: "center",
    pointerEvents: "none",
  },
  input: {
    width: "100%",
    padding: "12px 14px 12px 40px",
    border: "1.5px solid #E2E8F0",
    borderRadius: 10,
    fontSize: 14,
    color: "#1A2740",
    outline: "none",
    boxSizing: "border-box" as const,
    background: "#FAFBFC",
    transition: "border-color 0.2s",
    fontFamily: "inherit",
  },
  eyeBtn: {
    position: "absolute" as const,
    right: 10,
    top: "50%",
    transform: "translateY(-50%)",
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: 16,
    padding: 4,
    lineHeight: 1,
  },

  rememberRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    fontSize: 13,
  },
  rememberLabel: {
    display: "flex",
    alignItems: "center",
    color: "#8A9BB0",
    cursor: "pointer",
    userSelect: "none",
  },
  forgotLink: {
    color: "#C0392B",
    fontWeight: 600,
    cursor: "pointer",
    fontSize: 13,
  },

  btnPrimary: {
    width: "100%",
    padding: "13px",
    background: "#2979FF",
    color: "#FFFFFF",
    border: "none",
    borderRadius: 12,
    fontSize: 15,
    fontWeight: 700,
    cursor: "pointer",
    fontFamily: "inherit",
    transition: "opacity 0.2s, transform 0.1s",
    marginBottom: 10,
  },
  btnCreate: {
    width: "100%",
    padding: "12px",
    background: "#1565C0",
    color: "#FFFFFF",
    border: "none",
    borderRadius: 12,
    fontSize: 15,
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "inherit",
    marginBottom: 18,
  },

  divider: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    background: "#E2E8F0",
  },
  dividerText: {
    fontSize: 12,
    color: "#A0AEC0",
  },

  oauthRow: {
    display: "flex",
    gap: 10,
  },
  btnOauth: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: "10px 12px",
    background: "#F7FAFC",
    border: "1.5px solid #E2E8F0",
    borderRadius: 10,
    fontSize: 13,
    fontWeight: 500,
    cursor: "pointer",
    color: "#1A2740",
    fontFamily: "inherit",
    transition: "background 0.15s",
  },

  spinner: {
    display: "inline-block",
    width: 14,
    height: 14,
    border: "2px solid rgba(255,255,255,0.3)",
    borderTopColor: "#FFFFFF",
    borderRadius: "50%",
    animation: "spin 0.7s linear infinite",
  },
};
