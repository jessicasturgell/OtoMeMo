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
