import { useEffect, useState } from "react";
import { Link } from "react-router";
import GameCover from "../components/GameCover";

const API = "http://localhost:5233";

type Game = {
  id: number;
  title: string;
  originalTitle: string | null;
  romanizedTitle: string | null;
  description: string | null;
  coverUrl: string | null;
  category: string | null;
};

export default function GamesList() {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadGames() {
      try {
        const res = await fetch(`${API}/games`);
        if (!res.ok) throw new Error("Failed to fetch games");
        setGames(await res.json());
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadGames();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <>
      <h1>Games List</h1>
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
