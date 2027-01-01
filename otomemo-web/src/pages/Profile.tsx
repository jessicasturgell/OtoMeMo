import { useAuth } from "../auth/useAuth";
import type { PlaythroughWithGame } from "../types";
import { getPlaythroughs } from "../services/playthroughService";
import { useEffect, useState } from "react";

export default function Profile() {
  const { user } = useAuth();
  const [playthroughs, setPlaythroughs] = useState<{
    items: PlaythroughWithGame[];
  }>({ items: [] });

  useEffect(() => {
    getPlaythroughs()
      .then((items) => setPlaythroughs({ items }))
      .catch(console.error);
  }, []);

  return (
    <div>
      <h1>{user?.displayName ? `${user.displayName}'s Profile` : "Profile"}</h1>
      <p>This is the profile page.</p>
      <p>
        {user?.displayName} has logged {playthroughs.items.length}{" "}
        playthrough(s) with OtoMeMo.
      </p>
      <h2>Currently Playing:</h2>
      {playthroughs.items
        .filter((playthrough) => playthrough.status === "Playing")
        .map((playthrough) => (
          <ul key={playthrough.id}>
            <li>{playthrough.game.title}</li>
          </ul>
        ))}
    </div>
  );
}
