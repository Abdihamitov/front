import { useNavigate } from "react-router-dom";

interface SidebarProps {
  expanded: boolean;
  activeId: string;
  onNavigate: (route: string, id: string) => void;
  onLogout: () => void;
}

// ─── SVG иконки ──────────────────────────────────────────────────────────────
const Icons = {
  learning: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  ),
  history: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  ),
  games: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  ),
  quiz: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  ),
  competitions: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="12" cy="12" r="2" />
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
  ),
  logout: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  ),
};

const MENU_ITEMS = [
  {
    id: "learning",
    icon: Icons.learning,
    label: "Обучение",
    route: "/learning",
  },
  { id: "about", icon: Icons.history, label: "История", route: "/about" },
  { id: "games", icon: Icons.games, label: "Игры", route: "/games" },
  { id: "quiz", icon: Icons.quiz, label: "Quiz", route: "/quiz" },
  {
    id: "competitions",
    icon: Icons.competitions,
    label: "Состязания",
    route: "/competitions",
  },
];

export function Sidebar({
  expanded,
  activeId,
  onNavigate,
  onLogout,
}: SidebarProps) {
  const W_COLLAPSED = 72;
  const W_EXPANDED = 220;

  return (
    <aside
      style={{
        ...SS.root,
        width: expanded ? W_EXPANDED : W_COLLAPSED,
      }}
    >
      <div style={SS.section}>
        <p style={SS.sectionLabel}>{expanded ? "MENU" : ""}</p>

        {MENU_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              style={{
                ...SS.item,
                background: isActive ? "#FFFFFF" : "transparent",
                color: isActive ? "#1A2740" : "#5A6A82",
                justifyContent: expanded ? "flex-start" : "center",
                paddingLeft: expanded ? 12 : 0,
              }}
              onClick={() => onNavigate(item.route, item.id)}
              title={!expanded ? item.label : undefined}
            >
              <span
                style={{
                  ...SS.iconWrap,
                  background: isActive ? "#9E4C4C" : "#E8EDF4",
                  color: isActive ? "#FFFFFF" : "#5A6A82",
                }}
              >
                {item.icon}
              </span>
              <span
                style={{
                  ...SS.label,
                  opacity: expanded ? 1 : 0,
                  width: expanded ? "auto" : 0,
                  marginLeft: expanded ? 10 : 0,
                }}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      <div style={SS.section}>
        <p style={SS.sectionLabel}>{expanded ? "GENERAL" : ""}</p>

        <button
          style={{
            ...SS.item,
            color: "#C0392B",
            justifyContent: expanded ? "flex-start" : "center",
            paddingLeft: expanded ? 12 : 0,
          }}
          onClick={onLogout}
          title={!expanded ? "Выйти" : undefined}
        >
          <span
            style={{
              ...SS.iconWrap,
              background: "#E8EDF4",
              color: "#C0392B",
            }}
          >
            {Icons.logout}
          </span>
          <span
            style={{
              ...SS.label,
              opacity: expanded ? 1 : 0,
              width: expanded ? "auto" : 0,
              marginLeft: expanded ? 10 : 0,
            }}
          >
            Выйти
          </span>
        </button>
      </div>
    </aside>
  );
}

const SS: { [key: string]: React.CSSProperties } = {
  root: {
    background: "#FFFFFF",
    borderRight: "1px solid #EDF2F7",
    display: "flex",
    flexDirection: "column",
    padding: "24px 12px",
    transition: "width 0.28s cubic-bezier(0.4, 0, 0.2, 1)",
    overflow: "hidden",
    flexShrink: 0,
    minHeight: "calc(100vh - 64px)",
    position: "sticky",
    top: 64,
    alignSelf: "flex-start",
    height: "calc(100vh - 64px)",
  },
  section: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
  },
  sectionLabel: {
    margin: "0 0 8px 12px",
    fontSize: 10,
    fontWeight: 700,
    color: "#9E4C4C",
    letterSpacing: "0.1em",
    textTransform: "uppercase" as const,
    overflow: "hidden",
    whiteSpace: "nowrap" as const,
  },
  item: {
    display: "flex",
    alignItems: "center",
    width: "100%",
    padding: "8px 0",
    border: "none",
    borderRadius: 12,
    cursor: "pointer",
    transition: "all 0.2s ease",
    fontFamily: "inherit",
    fontSize: 14,
    fontWeight: 500,
    background: "transparent",
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "background 0.2s",
    flexShrink: 0,
  },
  label: {
    fontSize: 14,
    fontWeight: 500,
    transition: "opacity 0.2s, width 0.25s, margin 0.25s",
    whiteSpace: "nowrap" as const,
    overflow: "hidden",
  },
};
