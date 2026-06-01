function UncontrolledLogin() {
  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);

    const username = formData.get("username");
    const password = formData.get("password");
    const remember = formData.get("remember") === "on";

    console.log("Username:", username);
    console.log("Password:", password);
    console.log("Remember:", remember);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>
          Username
          <input name="username" type="text" />
        </label>
      </div>

      <div>
        <label>
          Password
          <input name="password" type="password" />
        </label>
      </div>

      <div>
        <label>
          <input name="remember" type="checkbox" />
          Remember me
        </label>
      </div>

      <button type="submit">login</button>
    </form>
  );
}

export default UncontrolledLogin;