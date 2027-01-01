import { Link } from "react-router";
import type { Playthrough, PlaythroughWithGame } from "../types";

type Props = { playthroughs: (Playthrough | PlaythroughWithGame)[] };

export default function PlaythroughList({ playthroughs }: Props) {
  if (playthroughs.length === 0) return <p>No playthroughs yet.</p>;

  return (
    <ul>
      {playthroughs.map((p) => (
        <li key={p.id}>
          {"game" in p && (
            <Link to={`/games/${p.game.id}`}>{p.game.title}</Link>
          )}{" "}
          {p.status}
          {p.startedOn && <span>, started {p.startedOn}</span>}
          {p.finishedOn && <span>, finished {p.finishedOn}</span>}
        </li>
      ))}
    </ul>
  );
}
