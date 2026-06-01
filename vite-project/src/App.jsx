import InteractiveWelcome from "./components/InteractiveWelcome";
import Login from "./components/Login";

function App() {
  function handleLogin(data) {
    console.log(data);
  }

  return (
    <div>
      <InteractiveWelcome />
      <Login onLogin={handleLogin} />
    </div>
  );
}

export default App;
