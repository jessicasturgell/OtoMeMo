import { useState, type SubmitEvent } from "react";
import { useNavigate } from "react-router";
import { registerUser } from "../services/userService";

export default function Register() {
  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [messages, setMessages] = useState<string[]>([]);
  const navigate = useNavigate();

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessages([]);

    if (password !== confirm) {
      setMessages(["Passwords do not match."]);
      return;
    }

    try {
      const errors = await registerUser(email, password, displayName);
      if (errors.length > 0) {
        setMessages(errors);
        return;
      }

      navigate("/login");
    } catch {
      setMessages(["Something went wrong."]);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Register</h1>
      <label>
        Email
        <input
          type="email"
          value={email}
          autoComplete="email"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </label>
      <label>
        Display name
        <input
          value={displayName}
          autoComplete="nickname"
          maxLength={30}
          onChange={(e) => setDisplayName(e.target.value)}
          required
        />
      </label>
      <label>
        Password
        <input
          type="password"
          value={password}
          autoComplete="new-password"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </label>
      <label>
        Confirm password
        <input
          type="password"
          value={confirm}
          autoComplete="new-password"
          onChange={(e) => setConfirm(e.target.value)}
          required
        />
      </label>
      <p>
        At least 6 characters, with uppercase, lowercase, a number and a symbol.
      </p>
      <button type="submit">Create account</button>
      <ul role="alert">
        {messages.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>
    </form>
  );
}
