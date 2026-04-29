function BasicReact() {
  const username = "shri";

  return (
    <>
      <h1>Hello, this is react</h1>
      <p>Hello {username}</p>
      <p>{username === "shri" ? "yes" : "no"}</p>
    </>
  );
}

export default BasicReact;
