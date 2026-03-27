import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/auth.store";
import { ROUTES } from "../constants";
import GirlImg from "../assets/girl.png";
import Logo from "../assets/logo.jpg";

const GIRL_SRC = GirlImg;
const LOGO_SRC = Logo;

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register, isLoading, error, clearError } = useAuthStore();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  const handleSubmit = async () => {
    if (!username.trim() || !email.trim() || !password.trim()) return;
    if (password !== confirmPassword) return;
    clearError();
    try {
      await register({
        username: username.trim(),
        password,
      });
      navigate(ROUTES.SELECT_AVATAR, { replace: true });
    } catch {}
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div style={styles.root}>
      <div style={styles.card}>
        {/* RIGHT: персонаж (девочка) */}
        <div style={styles.rightPanel}>
          <div style={styles.charWrap}>
            <img
              src={GIRL_SRC}
              alt="El Oyun character"
              style={styles.charImg}
            />
          </div>
        </div>

        {/* LEFT: форма */}
        <div style={styles.leftPanel}>
          <div style={styles.titleRow}>
            <div style={{ marginTop: 4 }}>
              <img
                src={LOGO_SRC}
                alt="logo"
                style={{ width: 32, height: 32, transform: "rotate(90deg)" }}
              />
            </div>
            <h1 style={styles.title}>
              Создайте аккаунт
              <br />
              El Oyun!
            </h1>
          </div>
          <p style={styles.subtitle}>
            Зарегистрируйтесь, чтобы начать обучение.
          </p>

          {error && <div style={styles.errorBox}>{error}</div>}

          <div style={styles.fieldWrap}>
            <label style={styles.label}>Имя пользователя</label>
            <div style={styles.inputWrap}>
              <span style={styles.inputIcon}>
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
                style={styles.input}
                placeholder="Введите своё имя пользователя"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyDown={handleKeyDown}
                autoComplete="username"
              />
            </div>
          </div>

          <div style={styles.fieldWrap}>
            <label style={styles.label}>Пароль</label>
            <div style={styles.inputWrap}>
              <span style={styles.inputIcon}>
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
                style={{ ...styles.input, paddingRight: 44 }}
                placeholder="Введите свой пароль"
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={handleKeyDown}
                autoComplete="new-password"
              />
              <button
                style={styles.eyeBtn}
                onClick={() => setShowPass((p) => !p)}
                tabIndex={-1}
                type="button"
              >
                {showPass ? "🙈" : "👁"}
              </button>
            </div>
          </div>

          <div style={styles.fieldWrap}>
            <label style={styles.label}>Подтвердите пароль</label>
            <div style={styles.inputWrap}>
              <span style={styles.inputIcon}>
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
                  ...styles.input,
                  paddingRight: 44,
                  borderColor:
                    password !== confirmPassword && confirmPassword
                      ? "#FC8181"
                      : "#E2E8F0",
                }}
                placeholder="Подтвердите свой пароль"
                type={showConfirmPass ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                onKeyDown={handleKeyDown}
                autoComplete="new-password"
              />
              <button
                style={styles.eyeBtn}
                onClick={() => setShowConfirmPass((p) => !p)}
                tabIndex={-1}
                type="button"
              >
                {showConfirmPass ? "🙈" : "👁"}
              </button>
            </div>
            {password !== confirmPassword && confirmPassword && (
              <div style={styles.passwordError}>Пароли не совпадают</div>
            )}
          </div>

          <button
            style={{ ...styles.btnPrimary, opacity: isLoading ? 0.7 : 1 }}
            onClick={handleSubmit}
            disabled={
              isLoading ||
              !username ||
              !email ||
              !password ||
              password !== confirmPassword
            }
          >
            {isLoading ? "Регистрация..." : "Зарегистрироваться"}
          </button>

          <div style={styles.divider}>
            <span style={styles.dividerLine} />
            <span style={styles.dividerText}>or</span>
            <span style={styles.dividerLine} />
          </div>

          <button
            style={styles.btnLogin}
            onClick={() => navigate(ROUTES.SIGN_IN)}
          >
            Уже есть аккаунт? Войти
          </button>
        </div>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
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
    flexDirection: "row-reverse",
    maxWidth: 860,
    width: "100%",
    boxShadow: "0 24px 64px rgba(0,0,0,0.18)",
    minHeight: 560,
  },

  rightPanel: {
    width: 320,
    flexShrink: 0,
    background: "#FFE8F0",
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
    objectFit: "contain",
    display: "block",
  },

  leftPanel: {
    flex: 1,
    padding: "44px 40px 36px",
    display: "flex",
    flexDirection: "column",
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

  passwordError: {
    color: "#C53030",
    fontSize: 12,
    marginTop: 6,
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
    position: "relative",
  },

  inputIcon: {
    position: "absolute",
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
    boxSizing: "border-box",
    background: "#FAFBFC",
    transition: "border-color 0.2s",
    fontFamily: "inherit",
  },

  eyeBtn: {
    position: "absolute",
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
    transition: "opacity 0.2s",
    marginBottom: 10,
  },

  btnLogin: {
    width: "100%",
    padding: "12px",
    background: "transparent",
    color: "#2979FF",
    border: "1.5px solid #2979FF",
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
    marginBottom: 16,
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
};
