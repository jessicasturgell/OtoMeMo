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
  displayName: string;
  isAdmin: boolean;
  isManager: boolean;
};
