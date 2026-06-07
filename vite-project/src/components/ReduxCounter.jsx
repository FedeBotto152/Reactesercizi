import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, reset } from "../store/counterSlice";

function ReduxCounter() {
  const counter = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Counter: {counter}</h2>

      <button onClick={() => dispatch(increment())}>increment</button>
      <button onClick={() => dispatch(decrement())}>decrement</button>
      <button onClick={() => dispatch(reset())}>reset</button>
    </div>
  );
}

export default ReduxCounter;