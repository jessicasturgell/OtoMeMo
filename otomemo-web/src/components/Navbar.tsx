import { NavLink, useNavigate } from "react-router";
import { useAuth } from "../auth/useAuth";

export default function Navbar() {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    const res = await fetch("http://localhost:5233/account/logout", {
      method: "POST",
      credentials: "include",
    });

    if (res.ok || res.status === 401) {
      await refreshUser();
      navigate("/");
    }
  }

  return (
    <nav>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/games">Games</NavLink>
      {user ? (
        <>
          {(user.isAdmin || user.isManager) && (
            <NavLink to="/admin">Admin Console</NavLink>
          )}
          <button type="button" onClick={handleLogout}>
            Log out
          </button>
        </>
      ) : (
        <>
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/register">Register</NavLink>
        </>
      )}
    </nav>
  );
}
