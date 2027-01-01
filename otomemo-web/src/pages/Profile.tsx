import { useAuth } from "../auth/useAuth";
import type { PlaythroughWithGame } from "../types";
import { getPlaythroughs } from "../services/playthroughService";
import PlaythroughsList from "../components/PlaythroughsList";
import { useEffect, useState } from "react";

export default function Profile() {
  const { user } = useAuth();
  const [playthroughs, setPlaythroughs] = useState<PlaythroughWithGame[]>([]);

  useEffect(() => {
    getPlaythroughs().then(setPlaythroughs).catch(console.error);
  }, []);

  return (
    <div>
      <h1>{user?.displayName ? `${user.displayName}'s Profile` : "Profile"}</h1>
      <p>This is the profile page.</p>
      <p>
        {user?.displayName} has logged {playthroughs.length} playthrough(s) with
        OtoMeMo.
      </p>
      <h2>Currently Playing:</h2>
      <PlaythroughsList
        playthroughs={playthroughs.filter((p) => p.status === "Playing")}
      />
    </div>
  );
}
