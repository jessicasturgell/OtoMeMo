import { Navigate, Outlet } from "react-router";
import { useAuth } from "./useAuth";

export default function RequireAdmin() {
  const { user } = useAuth();
  return user?.isAdmin ? <Outlet /> : <Navigate to="/" replace />;
}
