import { useEffect, useState } from "react";

type Game = {
  id: number;
  title: string;
  originalTitle: string | null;
  romanizedTitle: string | null;
  description: string | null;
  coverUrl: string | null;
};

export default function App() {
  const [games, setGames] = useState<Game[]>([]);

  useEffect(() => {
    fetch("http://localhost:5233/games")
      .then((res) => res.json())
      .then(setGames)
      .catch(console.error);
  }, []);

  return (
    <ul>
      {games.map((g) => (
        <li key={g.id}>
          {g.title}, {g.originalTitle}, {g.romanizedTitle}, {g.description},{" "}
          {g.coverUrl}
        </li>
      ))}
    </ul>
  );
}
