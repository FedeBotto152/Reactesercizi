import FocusableInput from "./components/FocusableInput";
import MountedMessage from "./components/MountedMessage";
import Counter from "./components/Counter";

function App() {
  return (
    <div>
      <FocusableInput />
      <MountedMessage />
      <Counter initialValue={0} />
    </div>
  );
}

export default App;
