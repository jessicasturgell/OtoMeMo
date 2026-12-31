import { useRef, useState, type SubmitEvent } from "react";
import { useAuth } from "../auth/useAuth";
import { deleteGame } from "../services/gameService";
import type { Game } from "../types";

type Props = { game: Game; onDeleted?: (game: Game) => void };

export default function DeleteGame({ game, onDeleted }: Props) {
  const { user } = useAuth();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [message, setMessage] = useState("");
  const [deleting, setDeleting] = useState(false);

  async function handleDelete(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setDeleting(true);

    try {
      await deleteGame(game.id);
      dialogRef.current?.close();
      onDeleted?.(game);
    } catch {
      setMessage("Couldn't delete the game.");
    } finally {
      setDeleting(false);
    }
  }

  if (!user?.isAdmin) return null;

  return (
    <>
      <button type="button" onClick={() => dialogRef.current?.showModal()}>
        Delete Game
      </button>

      <dialog
        ref={dialogRef}
        className="modal"
        aria-label="Delete game"
        onClose={() => setMessage("")}
      >
        <p>Delete {game.title}? This can’t be undone.</p>
        <button type="button" onClick={() => dialogRef.current?.close()}>
          Cancel
        </button>

        <form onSubmit={handleDelete}>
          <button type="submit" disabled={deleting}>
            {deleting ? "Deleting game..." : "Delete Game"}
          </button>
          <p role="status">{message}</p>
        </form>
      </dialog>
    </>
  );
}
