import { useState } from "react";
import Welcome from "./Welcome";

function InteractiveWelcome() {
  const [name, setName] = useState("");

  return (
    <div>
      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Insert name"
      />

      <Welcome name={name} />
    </div>
  );
}

export default InteractiveWelcome;