
import './App.css'

function App() {


  return (
    <>

    </>
  )
}

export default App
import { useState } from "react";
import useGithubUser from "./hooks/useGithubUser";

function App() {
  const [username, setUsername] = useState(null);
  const { user, loading, error, refetch } = useGithubUser(username);

  return (
    <div>
      <button onClick={() => setUsername("octocat")}>Load octocat</button>
      <button onClick={refetch} disabled={!username}>
        Refetch
      </button>

      {loading && <p>Loading...</p>}
      {error && <p>{error.message}</p>}

      {user && (
        <div>
          <h2>{user.name}</h2>
          <p>{user.login}</p>
          <img src={user.avatar_url} alt={user.login} width="100" />
        </div>
      )}
    </div>
  );
}

export default App;