import { Navigate, Outlet } from "react-router";
import { useAuth } from "./useAuth";

export default function RequireUser() {
  const { user } = useAuth();
  return user ? <Outlet /> : <Navigate to="/" replace />;
}
