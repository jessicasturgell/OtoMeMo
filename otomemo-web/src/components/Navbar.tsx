import { NavLink, useNavigate } from "react-router";
import { useAuth } from "../auth/useAuth";
import { logoutUser } from "../services/userService";

export default function Navbar() {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    if (await logoutUser()) {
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
          <NavLink to="/profile">Profile</NavLink>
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
