import { useState } from "react";

function useLoginForm() {
  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  return { form, handleChange };
}

export default useLoginForm;