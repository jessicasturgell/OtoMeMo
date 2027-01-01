import type { Game } from "../types";

const API = "http://localhost:5233";

export async function getGames(): Promise<Game[]> {
  const res = await fetch(`${API}/games`);
  if (!res.ok) throw new Error("Failed to fetch games");
  return res.json();
}

export async function getGame(id: string): Promise<Game> {
  const res = await fetch(`${API}/games/${id}`);
  if (!res.ok) throw new Error("Failed to fetch game");
  return res.json();
}

export async function createGame(game: Omit<Game, "id">): Promise<Game> {
  const res = await fetch(`${API}/games`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(game),
  });
  if (!res.ok) throw new Error("Failed to create game");
  return res.json();
}

export async function updateGame(
  id: number,
  game: Omit<Game, "id">,
): Promise<void> {
  const res = await fetch(`${API}/games/${id}`, {
    method: "PUT",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(game),
  });
  if (!res.ok) throw new Error("Failed to update game");
}

export async function deleteGame(id: number): Promise<void> {
  const res = await fetch(`${API}/games/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to delete game");
}
