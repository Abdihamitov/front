import Logo from "../../assets/logo.jpg";

const LOGO_SRC = Logo;

// ─── SVG иконки ──────────────────────────────────────────────────────────────
const Icons = {
  burger: (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  ),
  settings: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  ),
};

interface NavbarProps {
  expanded: boolean;
  onToggle: () => void;
  user: any;
  onSettings: () => void;
  onProfile: () => void;
}

export function Navbar({
  expanded,
  onToggle,
  user,
  onSettings,
  onProfile,
}: NavbarProps) {
  return (
    <nav style={NS.root}>
      <div style={NS.left}>
        <div style={NS.logoWrap}>
          <img src={LOGO_SRC} alt="logo" style={NS.logoImg} />
          <span style={NS.logoText}>El Oyun</span>
        </div>
        <button style={NS.burgerBtn} onClick={onToggle} aria-label="Меню">
          {Icons.burger}
        </button>
      </div>

      <div style={NS.right}>
        <button style={NS.iconBtn} onClick={onSettings} title="Настройки">
          {Icons.settings}
        </button>
        <button style={NS.avatarBtn} onClick={onProfile}>
          {user?.username?.[0]?.toUpperCase() ?? "A"}
        </button>
      </div>
    </nav>
  );
}

const NS: { [key: string]: React.CSSProperties } = {
  root: {
    height: 64,
    background: "#FFFFFF",
    borderBottom: "1px solid #EDF2F7",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 20px 0 20px",
    position: "sticky",
    top: 0,
    zIndex: 200,
    boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
  },
  left: {
    display: "flex",
    alignItems: "center",
    gap: 16,
  },
  burgerBtn: {
    width: 38,
    height: 38,
    borderRadius: 8,
    background: "none",
    border: "none",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#4A5568",
    transition: "background 0.15s",
    flexShrink: 0,
  },
  logoWrap: {
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  logoImg: {
    width: 32,
    height: 32,
    objectFit: "cover",
    borderRadius: 6,
    transform: "rotate(90deg)",
  },
  logoText: {
    fontWeight: 800,
    fontSize: 18,
    color: "#1A2740",
    letterSpacing: "-0.2px",
    fontFamily: "'Georgia', serif",
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
    background: "none",
    border: "1px solid #E2E8F0",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#4A5568",
    transition: "background 0.15s",
  },
  avatarBtn: {
    width: 36,
    height: 36,
    borderRadius: "50%",
    background: "#9E4C4C",
    color: "#FFFFFF",
    border: "none",
    cursor: "pointer",
    fontWeight: 700,
    fontSize: 15,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
};
