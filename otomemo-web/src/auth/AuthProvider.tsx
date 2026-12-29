import { useCallback, useEffect, useState, type ReactNode } from "react";
import { AuthContext, type User } from "./useAuth";

const API = "http://localhost:5233";

async function fetchUser(): Promise<User | null> {
  try {
    const res = await fetch(`${API}/account/me`, { credentials: "include" });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    setUser(await fetchUser());
  }, []);

  useEffect(() => {
    fetchUser().then((me) => {
      setUser(me);
      setLoading(false);
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}
