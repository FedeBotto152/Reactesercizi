import { useState } from "react";

function useCounter(initialValue = 0) {
  const [counter, setCounter] = useState(initialValue);

  function increment() {
    setCounter((prev) => prev + 1);
  }

  function decrement() {
    setCounter((prev) => prev - 1);
  }

  function reset() {
    setCounter(initialValue);
  }

  return { counter, increment, decrement, reset };
}

export default useCounter;