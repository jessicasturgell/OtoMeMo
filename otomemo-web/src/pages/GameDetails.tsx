import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useAuth } from "../auth/useAuth";
import DeleteGame from "../components/DeleteGame";
import EditGameForm from "../components/EditGameForm";
import GameCover from "../components/GameCover";
import PlaythroughList from "../components/PlaythroughsList";
import { getGame } from "../services/gameService";
import { getGamePlaythroughs } from "../services/playthroughService";
import type { Game, Playthrough } from "../types";

export default function GameDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [game, setGame] = useState<Game | null>(null);
  const [playthroughs, setPlaythroughs] = useState<{
    id?: string;
    items: Playthrough[];
  }>({ items: [] });

  useEffect(() => {
    getGame(id!)
      .catch(() => null)
      .then(setGame);
  }, [id]);

  useEffect(() => {
    if (!user) return;
    getGamePlaythroughs(Number(id))
      .then((items) => setPlaythroughs({ id, items }))
      .catch(console.error);
  }, [id, user]);

  console.log({ id, playthroughs });

  if (!game) return <p>Loading...</p>;

  return (
    <>
      <h1>{game.title}</h1>
      <EditGameForm game={game} onSaved={setGame} />
      <DeleteGame game={game} onDeleted={() => navigate("/games")} />
      <div className="game-card">
        <GameCover title={game.title} coverUrl={game.coverUrl} />
      </div>
      <h2>
        {game.originalTitle} {game.romanizedTitle}
      </h2>
      <p>Category: {game.category}</p>
      <p>{game.description}</p>

      {user && (
        <section>
          <h2>Your playthroughs</h2>
          <PlaythroughList
            playthroughs={playthroughs.id === id ? playthroughs.items : []}
          />
        </section>
      )}
    </>
  );
}
