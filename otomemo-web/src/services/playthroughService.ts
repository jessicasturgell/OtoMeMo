import type { Playthrough, PlaythroughWithGame } from "../types";

const API = "http://localhost:5233";

export async function getPlaythroughs(): Promise<PlaythroughWithGame[]> {
  const res = await fetch(`${API}/playthroughs`, { credentials: "include" });
  if (!res.ok) throw new Error("Failed to fetch playthroughs");
  return res.json();
}

export async function getPlaythrough(id: number): Promise<Playthrough> {
  const res = await fetch(`${API}/playthroughs/${id}`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to fetch playthrough");
  return res.json();
}

export async function createPlaythrough(
  input: Omit<Playthrough, "id" | "createdAt">,
): Promise<Playthrough> {
  const res = await fetch(`${API}/playthroughs`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("Failed to create playthrough");
  return res.json();
}

export async function updatePlaythrough(
  id: number,
  input: Omit<Playthrough, "id" | "createdAt">,
): Promise<void> {
  const res = await fetch(`${API}/playthroughs/${id}`, {
    method: "PUT",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("Failed to update playthrough");
}

export async function deletePlaythrough(id: number): Promise<void> {
  const res = await fetch(`${API}/playthroughs/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to delete playthrough");
}

export async function getGamePlaythroughs(gameId: number): Promise<Playthrough[]> {
  const res = await fetch(`${API}/games/${gameId}/playthroughs`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to fetch playthroughs");
  return res.json();
}