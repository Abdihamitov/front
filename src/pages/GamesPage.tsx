import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppLayout } from "../components/AppLayout";
import { useGames } from "../hooks";
import { ROUTES } from "../constants";

// Импорты изображений
import OrdoImg from "../assets/games-1.jpg";
import OdaryshImg from "../assets/games-2.jpg";
import AtChabyshImg from "../assets/games-3.jpg";
import KyzKuumaivImg from "../assets/games-4.jpg";
import ToguzKorgolImg from "../assets/games-5.jpg";
import ArkanTartyshImg from "../assets/games-6.jpg";

const MOCK_GAMES = [
  {
    id: 1,
    title: "Ордо",
    rating: 5.0,
    image: OrdoImg,
  },
  {
    id: 2,
    title: "Оодарыш",
    rating: 4.7,
    image: OdaryshImg,
  },
  {
    id: 3,
    title: "Ат-чабыш",
    rating: 5.0,
    image: AtChabyshImg,
  },
  {
    id: 4,
    title: "Кыз куумай",
    rating: 5.0,
    image: KyzKuumaivImg,
  },
  {
    id: 5,
    title: "Тогуз коргол",
    rating: 4.7,
    image: ToguzKorgolImg,
  },
  {
    id: 6,
    title: "Аркан тартыш",
    rating: 4.7,
    image: ArkanTartyshImg,
  },
];

export default function GamesPage() {
  const navigate = useNavigate();
  const { data: games, isLoading } = useGames();
  const [hovered, setHovered] = useState<number | null>(null);

  const list = games?.length ? games : MOCK_GAMES;

  return (
    <AppLayout activeId="games">
      <div style={styles.container}>
        <h2 style={styles.title}>Национальные игры Кыргызов</h2>

        {isLoading ? (
          <div style={styles.loading}>Загрузка...</div>
        ) : (
          <div style={styles.grid}>
            {list.map((game, i) => {
              const isHov = hovered === game.id;
              return (
                <div
                  key={game.id}
                  style={{
                    ...styles.card,
                    background: "#fff",
                    transform: isHov ? "translateY(-5px)" : "none",
                    boxShadow: isHov
                      ? "0 8px 28px rgba(0,0,0,0.14)"
                      : "0 2px 10px rgba(0,0,0,0.07)",
                  }}
                  onClick={() => navigate(`/games/${game.id}`)}
                  onMouseEnter={() => setHovered(game.id)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <div style={styles.imgWrap}>
                    <img
                      src={game.image}
                      alt={game.title}
                      style={styles.img}
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display =
                          "none";
                      }}
                    />
                  </div>
                  <div style={styles.cardBody}>
                    <p style={styles.cardTitle}>{game.title}</p>
                    <p style={styles.cardRating}>
                      {"⭐".repeat(Math.round(game.rating ?? 5))} {game.rating}
                    </p>
                    <button style={styles.btnPlay}>Играть ↗</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    width: "100%",
  },
  title: {
    margin: "0 0 24px",
    fontSize: 20,
    fontWeight: 700,
    color: "#1A2740",
  },
  loading: {
    textAlign: "center",
    padding: 48,
    color: "#8A9BB0",
    fontSize: 16,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 20,
  },
  card: {
    borderRadius: 14,
    overflow: "hidden",
    cursor: "pointer",
    transition: "transform 0.2s, box-shadow 0.2s",
  },
  imgWrap: {
    height: 168,
    overflow: "hidden",
    background: "#EDF2F7",
  },
  img: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },
  cardBody: {
    padding: "12px 14px 16px",
  },
  cardTitle: {
    margin: "0 0 4px",
    fontWeight: 700,
    fontSize: 15,
    color: "#1A2740",
  },
  cardRating: {
    margin: "0 0 10px",
    fontSize: 12,
    color: "#5A6A82",
  },
  btnPlay: {
    background: "#9E4C4C",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "7px 14px",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: 4,
  },
};
