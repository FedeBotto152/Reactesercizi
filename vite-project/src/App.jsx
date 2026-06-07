import Welcome from "./components/Welcome";
import Counter from "./components/Counter";
import Login from "./components/Login";
import Clock from "./components/Clock";
import UncontrolledLogin from "./components/UncontrolledLogin";
import FocusableInput from "./components/FocusableInput";

function App() {
  return (
    <div>
      <Welcome name="Federico" />
      <Counter />
      <Login />
      <Clock />
      <UncontrolledLogin />
      <FocusableInput />
    </div>
  );
}

export default App;