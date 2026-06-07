import { useEffect, useRef } from "react";
import Form from "react-bootstrap/Form";

function FocusableInput() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return <Form.Control ref={inputRef} placeholder="Focusable input" />;
}

export default FocusableInput;