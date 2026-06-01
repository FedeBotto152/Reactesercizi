import { useEffect, useRef, useState } from "react";

function Counter({ initialValue }) {
  const [counter, setCounter] = useState(initialValue);
  const directionRef = useRef(null);
  const previousDirectionRef = useRef(null);

  useEffect(() => {
    if (counter > initialValue) {
      directionRef.current = "up";
    } else if (counter < initialValue) {
      directionRef.current = "down";
    } else {
      directionRef.current = null;
    }

    if (directionRef.current !== previousDirectionRef.current) {
      console.log(directionRef.current);
      previousDirectionRef.current = directionRef.current;
    }
  }, [counter, initialValue]);

  return (
    <div>
      <h2>{counter}</h2>

      <button onClick={() => setCounter((prev) => prev + 1)}>
        Increment
      </button>

      <button onClick={() => setCounter((prev) => prev - 1)}>
        Decrement
      </button>

      <button onClick={() => setCounter(initialValue)}>
        Reset
      </button>
    </div>
  );
}

export default Counter;