import { useState } from "react";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  function handleLogin() {
    onLogin({
      username,
      password,
      remember,
    });
  }

  function handleReset() {
    setUsername("");
    setPassword("");
    setRemember(false);
  }

  return (
    <div>
      <input
        type="text"
        value={username}
        onChange={(event) => setUsername(event.target.value)}
        placeholder="Username"
      />

      <input
        type="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        placeholder="Password"
      />

      <label>
        <input
          type="checkbox"
          checked={remember}
          onChange={(event) => setRemember(event.target.checked)}
        />
        Remember
      </label>

      <button onClick={handleLogin} disabled={!username || !password}>
        login
      </button>

      <button onClick={handleReset}>reset</button>
    </div>
  );
}

export default Login;