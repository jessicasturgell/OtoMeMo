import { useCallback, useEffect, useState, type ReactNode } from "react";
import { AuthContext } from "./useAuth";
import type { User } from "../types";
import { getCurrentUser } from "../services/userService";

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    setUser(await getCurrentUser());
  }, []);

  useEffect(() => {
    getCurrentUser().then((me) => {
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
