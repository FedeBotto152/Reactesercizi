import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUser, removeUser } from "../store/usersSlice";

function ReduxGithubUsers() {
  const [username, setUsername] = useState("");
  const users = useSelector((state) => state.users.items);
  const loading = useSelector((state) => state.users.loading);
  const error = useSelector((state) => state.users.error);
  const dispatch = useDispatch();

  function handleFetchUser() {
    dispatch(fetchUser(username));
    setUsername("");
  }

  return (
    <div>
      <input
        value={username}
        onChange={(event) => setUsername(event.target.value)}
        placeholder="Github username"
      />

      <button onClick={handleFetchUser}>fetch user</button>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} - {user.login}
            <button onClick={() => dispatch(removeUser(user.id))}>
              remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ReduxGithubUsers;