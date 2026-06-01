import "./App.css";
import Counter from "./components/counter";
import Clock from "./components/clock";

function App() {
  return (
    <>
      <Counter initialValue={0} incrementAmount={1} />
      <Clock />
    </>
  );
}

export default App;
