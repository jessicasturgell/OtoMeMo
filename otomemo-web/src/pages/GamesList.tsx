import { useEffect, useState } from "react";
import { Link } from "react-router";
import GameCover from "../components/GameCover";
import { getGames } from "../services/gameService";
import type { Game } from "../types";
import AddGameForm from "../components/AddGameForm";
import { useAuth } from "../auth/useAuth";

export default function GamesList() {
  const [games, setGames] = useState<Game[]>([]);
  const { user } = useAuth();

  useEffect(() => {
    getGames().then(setGames).catch(console.error);
  }, []);

  return (
    <>
      <h1>Games List</h1>{" "}
      {(user?.isAdmin || user?.isManager) && (
        <AddGameForm
          onAdded={(game) => setGames((current) => [...current, game])}
        />
      )}
      <div className="games-container">
        {games.map((game) => (
          <Link key={game.id} to={`/games/${game.id}`} className="game-card">
            <GameCover title={game.title} coverUrl={game.coverUrl} />
            <div>{game.title}</div>
          </Link>
        ))}
      </div>
    </>
  );
}
