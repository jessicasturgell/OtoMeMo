import { useRef, useState, type SubmitEvent } from "react";
import { createGame } from "../services/gameService";
import type { Game } from "../types";
import { useAuth } from "../auth/useAuth";

type Props = { onAdded?: (game: Game) => void };

export default function AddGameForm({ onAdded }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [originalTitle, setOriginalTitle] = useState("");
  const [romanizedTitle, setRomanizedTitle] = useState("");
  const [description, setDescription] = useState("");
  const [coverUrl, setCoverUrl] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  function resetFields() {
    setTitle("");
    setOriginalTitle("");
    setRomanizedTitle("");
    setDescription("");
    setCoverUrl("");
  }

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setSaving(true);

    try {
      const created = await createGame({
        title: title.trim(),
        originalTitle: originalTitle.trim() || null,
        romanizedTitle: romanizedTitle.trim() || null,
        description: description.trim() || null,
        coverUrl: coverUrl.trim() || null,
        category: "Otome",
      });

      onAdded?.(created);
      dialogRef.current?.close();
    } catch {
      setMessage("Couldn't add the game.");
    } finally {
      setSaving(false);
    }
  }

  if (!user?.isAdmin && !user?.isManager) return null;

  return (
    <>
      <button type="button" onClick={() => dialogRef.current?.showModal()}>
        Add Game
      </button>

      <dialog
        ref={dialogRef}
        className="modal"
        aria-label="Add game"
        onClose={() => {
          resetFields();
          setMessage("");
        }}
      >
        <button type="button" onClick={() => dialogRef.current?.close()}>
          Close
        </button>

        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="title">Title:</label>
            <input
              id="title"
              value={title}
              required
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="originalTitle">Original Title:</label>
            <input
              id="originalTitle"
              value={originalTitle}
              onChange={(e) => setOriginalTitle(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="romanizedTitle">Romanized Title:</label>
            <input
              id="romanizedTitle"
              value={romanizedTitle}
              onChange={(e) => setRomanizedTitle(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="description">Description:</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="coverUrl">Cover URL:</label>
            <input
              type="url"
              id="coverUrl"
              value={coverUrl}
              onChange={(e) => setCoverUrl(e.target.value)}
            />
          </div>
          <button type="submit" disabled={saving}>
            {saving ? "Adding game to catalog..." : "Submit"}
          </button>
          <p role="status">{message}</p>
        </form>
      </dialog>
    </>
  );
}
