import { Link, Route, Routes } from "react-router-dom";
import Welcome from "./components/Welcome";
import Counter from "./components/Counter";
import GithubUsers from "./components/GithubUsers";
import ShowGithubUser from "./components/ShowGithubUser";

function App() {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/counter">Counter</Link> |{" "}
        <Link to="/users">Users</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Welcome name="Federico" />} />
        <Route path="/counter" element={<Counter />} />

        <Route path="/users" element={<GithubUsers />}>
          <Route index element={<p>Aggiungi un utente e selezionalo</p>} />
          <Route path=":username" element={<ShowGithubUser />} />
        </Route>

        <Route path="*" element={<h2>Not Found</h2>} />
      </Routes>
    </div>
  );
}

export default App;