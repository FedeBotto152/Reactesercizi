import { useEffect, useState } from "react";
import "./Clock.scss";

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return <h2 className="clock">{time.toLocaleTimeString()}</h2>;
}

export default Clock;