import { Routes, Route } from "react-router";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/Navbar";
import GamesList from "./pages/GamesList";
import Home from "./pages/Home";
import { GameDetails } from "./pages/GameDetails";
import Profile from "./pages/Profile";
import RequireUser from "./auth/RequireUser";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/games" element={<GamesList />} />
          <Route path="/games/:id" element={<GameDetails />} />
          <Route path="/profile" element={<RequireUser />}>
            <Route index element={<Profile />} />
          </Route>
        </Routes>
      </main>
    </>
  );
}
