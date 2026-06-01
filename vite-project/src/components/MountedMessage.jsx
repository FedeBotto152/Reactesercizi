import { useEffect, useRef } from "react";

function MountedMessage() {
  const mountedRef = useRef(false);

  useEffect(() => {
    if (!mountedRef.current) {
      console.log("Component mounted for the first time");
      mountedRef.current = true;
    }
  }, []);

  return <h2>Mounted message</h2>;
}

export default MountedMessage;