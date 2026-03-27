import { useParams } from "react-router-dom";
import { AppLayout } from "../components/AppLayout";

export default function GameLobbyPage() {
  const { id } = useParams();

  return (
    <AppLayout activeId="games">
      <div>
        <h1>Лобби игры #{id}</h1>
        <p>Ожидание игроков...</p>
      </div>
    </AppLayout>
  );
}
