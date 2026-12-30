import { useEffect, useState } from "react";
import { useParams } from "react-router";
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

export function GameDetails() {
  const [game, setGame] = useState<Game | null>(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {
    async function loadGame() {
      try {
        const res = await fetch(`${API}/games/${id}`);
        if (!res.ok) throw new Error("Failed to fetch game");
        setGame(await res.json());
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadGame();
  }, [id]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!game) {
    return <p>Game not found.</p>;
  }

  return (
    <>
      <h1>{game.title}</h1>
      <GameCover title={game.title} coverUrl={game.coverUrl} />
      <h2>
        {game.originalTitle} {game.romanizedTitle}
      </h2>
      <p>Category: {game.category}</p>
      <p>{game.description}</p>
    </>
  );
}
