import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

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
  const navigate = useNavigate();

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
      {games.map((game) => (
        <div key={game.id}>
          <h2 onClick={() => navigate(`/games/${game.id}`)}>
            {game.title}
          </h2>
          <p>{game.description}</p>
          {game.coverUrl && (
            <img src={game.coverUrl} alt={game.title + " Cover"} />
          )}
        </div>
      ))}
    </>
  );
}
