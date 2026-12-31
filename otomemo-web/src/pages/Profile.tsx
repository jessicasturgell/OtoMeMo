import { useAuth } from "../auth/useAuth";

export default function Profile() {
  const { user } = useAuth();

  return (
    <div>
      <h1>{user?.displayName ? `${user.displayName}'s Profile` : "Profile"}</h1>
      <p>This is the profile page.</p>
    </div>
  );
}
