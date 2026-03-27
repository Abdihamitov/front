import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/auth.store";
import { ROUTES } from "../constants";
import { Navbar } from "./ui/Navbar";
import { Sidebar } from "./ui/Sidebar";

interface AppLayoutProps {
  children: React.ReactNode;
  activeId?: string;
}

export function AppLayout({ children, activeId = "" }: AppLayoutProps) {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [expanded, setExpanded] = useState(false);

  const handleNavigate = (route: string) => {
    navigate(route);
  };

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.SIGN_IN, { replace: true });
  };

  const handleToggleSidebar = () => {
    setExpanded((prev) => !prev);
  };

  return (
    <div style={styles.root}>
      <Navbar
        expanded={expanded}
        onToggle={handleToggleSidebar}
        user={user}
        onSettings={() => navigate(ROUTES.SETTINGS)}
        onProfile={() => navigate(ROUTES.PROFILE)}
      />
      <div style={styles.body}>
        <Sidebar
          expanded={expanded}
          activeId={activeId}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
        />
        <main style={styles.main}>{children}</main>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  root: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
    background: "#F9F9F9",
    fontFamily: "'Segoe UI', system-ui, sans-serif",
  },
  body: {
    display: "flex",
    flex: 1,
    background: "#F9F9F9",
  },
  main: {
    flex: 1,
    padding: "32px 36px",
    overflowY: "auto",
    minWidth: 0,
    background: "#F9F9F9",
  },
};
