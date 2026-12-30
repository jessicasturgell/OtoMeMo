import { useEffect, useState } from "react";
import { useParams } from "react-router";
import GameCover from "../components/GameCover";
import { getGame } from "../services/gameService";
import type { Game } from "../types";
import EditGameForm from "../components/EditGameForm";
import { useAuth } from "../auth/useAuth";

export function GameDetails() {
  const [game, setGame] = useState<Game | null>(null);
  const { id } = useParams();
  const { user } = useAuth();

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
      <h1>{game.title}</h1>
      {(user?.isAdmin || user?.isManager) && (
        <EditGameForm
          game={game}
          onSaved={(updatedGame) => setGame(updatedGame)}
        />
      )}
      <GameCover title={game.title} coverUrl={game.coverUrl} />
      <h2>
        {game.originalTitle} {game.romanizedTitle}
      </h2>
      <p>Category: {game.category}</p>
      <p>{game.description}</p>
    </>
  );
}
