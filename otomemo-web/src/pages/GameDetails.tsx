import { useEffect, useState } from "react";
import { useParams } from "react-router";
import GameCover from "../components/GameCover";
import { getGame } from "../services/gameService";
import type { Game } from "../types";
import EditGameForm from "../components/EditGameForm";

export function GameDetails() {
  const [game, setGame] = useState<Game | null>(null);
  const { id } = useParams();

  useEffect(() => {
    getGame(id!)
      .catch(() => null)
      .then((game) => setGame(game));
  }, [id]);

  if (!game) {
    return null;
  }

  return (
    <>
      <h1>{game.title}</h1> <EditGameForm game={game} onSaved={setGame} />
      <GameCover title={game.title} coverUrl={game.coverUrl} />
      <h2>
        {game.originalTitle} {game.romanizedTitle}
      </h2>
      <p>Category: {game.category}</p>
      <p>{game.description}</p>
    </>
  );
}
