import useCounter from "./hooks/useCounter";
import useLoginForm from "./hooks/useLoginForm";
import useGithubUser from "./hooks/useGithubUser";
import useCurrentLocation from "./hooks/useCurrentLocation";

function App() {
  const { counter, increment, decrement, reset } = useCounter(0);
  const { form, handleChange } = useLoginForm();
  const { user, loading, error, fetchGithubUser } = useGithubUser();
  const {
    location,
    loading: locationLoading,
    error: locationError,
    getCurrentLocation,
  } = useCurrentLocation();

  return (
    <div>
      <h2>Counter: {counter}</h2>
      <button onClick={increment}>increment</button>
      <button onClick={decrement}>decrement</button>
      <button onClick={reset}>reset</button>

      <hr />

      <input
        name="username"
        value={form.username}
        onChange={handleChange}
        placeholder="username"
      />

      <input
        name="password"
        value={form.password}
        onChange={handleChange}
        placeholder="password"
      />

      <p>{form.username}</p>
      <p>{form.password}</p>

      <hr />

      <button onClick={() => fetchGithubUser("octocat")}>
        Fetch Github User
      </button>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {user && (
        <div>
          <h2>{user.name}</h2>
          <p>{user.login}</p>
          <img src={user.avatar_url} alt={user.login} width="100" />
        </div>
      )}

      <hr />

      <button onClick={getCurrentLocation}>Get location</button>

      {locationLoading && <p>Loading location...</p>}
      {locationError && <p>{locationError}</p>}

      {location && (
        <p>
          Lat: {location.coords.latitude}, Lon: {location.coords.longitude}
        </p>
      )}
    </div>
  );
}

export default App;