import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppLayout } from "../components/AppLayout";

const REGIONS = [
  { id: 1, name: "Таласская область", color: "#C8F0E8" },
  { id: 2, name: "Чуйская область", color: "#C8D8F0" },
  { id: 3, name: "Ошская область", color: "#F0C8C8" },
  { id: 4, name: "Нарынская область", color: "#D8C8F0" },
  { id: 5, name: "Баткенская область", color: "#C8F0C8" },
  { id: 6, name: "Джалал-Абадская область", color: "#F0E8C8" },
  { id: 7, name: "Иссык-Кульская область", color: "#C8D0F8" },
];

export default function CompetitionsPage() {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState<number | null>(null);

  const handleRegionClick = (regionName: string) => {
    navigate(`/competitions/${regionName}`);
  };

  return (
    <AppLayout activeId="competitions">
      <div style={styles.container}>
        <div style={styles.content}>
          <h1 style={styles.title}>Где ищем состязание? </h1>

          <div style={styles.regionsGrid}>
            {REGIONS.map((region) => (
              <div
                key={region.id}
                style={{
                  ...styles.regionCard,
                  background: region.color,
                  transform:
                    hovered === region.id ? "translateY(-4px)" : "none",
                }}
                onClick={() => handleRegionClick(region.name)}
                onMouseEnter={() => setHovered(region.id)}
                onMouseLeave={() => setHovered(null)}
              >
                <h3 style={styles.regionName}>{region.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    width: "100%",
    minHeight: "calc(100vh - 64px)",
    backgroundColor: "rgb(229, 229, 229)",
    borderRadius: "20px",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    maxWidth: 800,
    width: "100%",
    margin: "0 auto",
    padding: "40px 20px",
  },
  title: {
    fontSize: 48,
    fontWeight: 700,
    color: "#2c2c2c",
    textAlign: "center",
    marginBottom: 48,
    textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
    fontFamily: "'Georgia', serif",
  },
  regionsGrid: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  regionCard: {
    padding: "20px 28px",
    borderRadius: 16,
    cursor: "pointer",
    transition: "transform 0.2s, box-shadow 0.2s",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
  },
  regionName: {
    margin: 0,
    fontSize: 20,
    fontWeight: 600,
    color: "#1A2740",
    textAlign: "center",
  },
};
