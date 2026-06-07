import { useEffect, useState } from "react";

function GithubUser({ username }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://api.github.com/users/${username}`)
      .then((response) => response.json())
      .then((data) => setUser(data));
  }, [username]);

  if (!user) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.login}</p>
      <img src={user.avatar_url} alt={user.login} width="100" />
    </div>
  );
}

export default GithubUser;