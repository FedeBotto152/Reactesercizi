function UncontrolledLogin() {
  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    console.log(Object.fromEntries(formData));
  }

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-gray-200 rounded">
      <input name="username" className="border p-2 m-2" placeholder="username" />

      <input
        name="password"
        type="password"
        className="border p-2 m-2"
        placeholder="password"
      />

      <button className="bg-blue-500 text-white p-2 rounded">login</button>
    </form>
  );
}

export default UncontrolledLogin;