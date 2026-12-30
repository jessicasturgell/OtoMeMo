import { useRef, useState, type SubmitEvent } from "react";
import { useAuth } from "../auth/useAuth";
import { updateGame } from "../services/gameService";
import type { Game } from "../types";

type Props = { game: Game; onSaved: (game: Game) => void };

export default function UpdateGameForm({ game, onSaved }: Props) {
  const { user } = useAuth();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [title, setTitle] = useState("");
  const [originalTitle, setOriginalTitle] = useState("");
  const [romanizedTitle, setRomanizedTitle] = useState("");
  const [description, setDescription] = useState("");
  const [coverUrl, setCoverUrl] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  function openModal() {
    setTitle(game.title);
    setOriginalTitle(game.originalTitle ?? "");
    setRomanizedTitle(game.romanizedTitle ?? "");
    setDescription(game.description ?? "");
    setCoverUrl(game.coverUrl ?? "");
    setMessage("");
    dialogRef.current?.showModal();
  }

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setSaving(true);

    const updated: Game = {
      id: game.id,
      title: title.trim(),
      originalTitle: originalTitle.trim() || null,
      romanizedTitle: romanizedTitle.trim() || null,
      description: description.trim() || null,
      coverUrl: coverUrl.trim() || null,
      category: game.category,
    };

    try {
      await updateGame(game.id, updated);
      onSaved(updated);
      setMessage("Game updated!");
    } catch {
      setMessage("Couldn't update the game.");
    } finally {
      setSaving(false);
    }
  }

  if (!user?.isAdmin && !user?.isManager) return null;

  return (
    <>
      <button type="button" onClick={openModal}>
        Edit Game
      </button>

      <dialog ref={dialogRef} className="modal" aria-label="Edit game">
        <button type="button" onClick={() => dialogRef.current?.close()}>
          Close
        </button>

        <form onSubmit={handleSubmit}>
          <label>
            Title
            <input
              value={title}
              required
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>
          <label>
            Original title
            <input
              value={originalTitle}
              onChange={(e) => setOriginalTitle(e.target.value)}
            />
          </label>
          <label>
            Romanized title
            <input
              value={romanizedTitle}
              onChange={(e) => setRomanizedTitle(e.target.value)}
            />
          </label>
          <label>
            Description
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </label>
          <label>
            Cover URL
            <input
              type="url"
              value={coverUrl}
              onChange={(e) => setCoverUrl(e.target.value)}
            />
          </label>
          <button type="submit" disabled={saving}>
            {saving ? "Updating game..." : "Submit"}
          </button>
          <p role="status">{message}</p>
        </form>
      </dialog>
    </>
  );
}
