import { useState, useContext } from "react";
import UserContext from "../context/UserContext";

export const Login = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const { setUser } = useContext(UserContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    setUser({ name, password });
  };
  return (
    <>
      <h2>Login</h2>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        name="username"
        id=""
        placeholder="username"
      />
      <input
        type="text"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        name="password"
        id=""
        placeholder="password"
      />
      <button onClick={handleSubmit}>Login</button>
    </>
  );
};
