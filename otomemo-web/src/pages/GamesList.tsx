import { useEffect, useState } from "react";
import { Link } from "react-router";
import GameCover from "../components/GameCover";
import { getGames } from "../services/gameService";
import type { Game } from "../types";
import AddGameForm from "../components/AddGameForm";

export default function GamesList() {
  const [games, setGames] = useState<Game[]>([]);

  useEffect(() => {
    getGames().then(setGames).catch(console.error);
  }, []);

  return (
    <>
      <h1>Games List</h1>{" "}
      <AddGameForm
        onAdded={(game) => setGames((current) => [...current, game])}
      />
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
