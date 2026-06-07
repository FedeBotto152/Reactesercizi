import { useState } from "react";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const loginButtonColor = password.length < 8 ? "red" : "green";

  return (
    <div>
      <input
        value={username}
        onChange={(event) => setUsername(event.target.value)}
        placeholder="username"
      />

      <input
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        placeholder="password"
        type="password"
      />

      <button style={{ backgroundColor: loginButtonColor }}>login</button>
    </div>
  );
}

export default Login;