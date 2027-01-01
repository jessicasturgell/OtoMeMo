export type Game = {
  id: number;
  title: string;
  originalTitle: string | null;
  romanizedTitle: string | null;
  description: string | null;
  coverUrl: string | null;
  category: "Otome" | "Amare" | "Joseimuke";
};

export type User = {
  email: string;
  displayName: string | null;
  isAdmin: boolean;
  isManager: boolean;
};

export type Playthrough = {
  id: number;
  gameId: number;
  status: "Playing" | "Finished" | "Dropped";
  startedOn: string | null;
  finishedOn: string | null;
  createdAt: string;
};

export type GameSummary = {
  id: number;
  title: string;
  coverUrl: string | null;
};

export type PlaythroughWithGame = {
  id: number;
  game: GameSummary;
  status: "Playing" | "Finished" | "Dropped";
  startedOn: string | null;
  finishedOn: string | null;
  createdAt: string;
};
