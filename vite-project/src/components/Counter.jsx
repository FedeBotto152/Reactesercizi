import { useState } from "react";

function Counter() {
  const [counter, setCounter] = useState(0);

  return (
    <div>
      <h2
        style={{
          backgroundColor: "lightgray",
          border: "2px solid black",
          padding: "10px",
        }}
      >
        {counter}
      </h2>

      <button onClick={() => setCounter((prev) => prev + 1)}>+</button>
      <button onClick={() => setCounter((prev) => prev - 1)}>-</button>
    </div>
  );
}

export default Counter;