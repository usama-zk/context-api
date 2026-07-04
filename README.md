# The React Context API: A Step-by-Step Guide

The Context API allows you to share data (like user info, theme, or language settings) across your entire app without having to pass props down manually through every single component—a problem known as **prop drilling**.

Here is the 5-step process to set up and use Context in a React application.

## 1. Create the Context

Think of the Context as an empty box that will eventually hold your data. We create this in its own file so it can be easily imported wherever we need it.

`/src/context/UserContext.js`

```javascript
import { createContext } from "react";

// Create the context
const UserContext = createContext();

export default UserContext;
```

## 2. Create the Provider

The Provider is a special wrapper component. Its job is to hold the actual state (the data) and "provide" it to any child components nested inside it.

`/src/context/UserContextProvider.jsx`

```javascript
import { useState } from "react";
import UserContext from "./UserContext";

const UserContextProvider = ({ children }) => {
  // Define the state you want to share globally
  const [user, setUser] = useState(null);

  return (
    // Pass the state and the updater function down via the "value" prop
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserContextProvider;
```

> **Note:** We use `{children}` here so that any components we wrap this Provider around will render normally inside it.

## 3. Wrap Your App with the Provider

To make the Context data available to your components, you need to wrap them in the Provider you just created. Usually, this is done high up in your component tree, like in `App.jsx` or `main.jsx`.

`App.jsx`

```javascript
import "./App.css";
import UserContextProvider from "./context/UserContextProvider.jsx";
import { Login } from "./components/Login.jsx";
import Profile from "./components/Profile.jsx";

function App() {
  return (
    // Everything inside here now has access to the user state!
    <UserContextProvider>
      <Login />
      <Profile />
    </UserContextProvider>
  );
}

export default App;
```

## 4. Set Values from a Child Component

To change the global state, import `useContext` and your `UserContext`. Destructure the `setUser` function from it, and use it just like a normal state setter.

`/src/components/Login.jsx`

```javascript
import { useState, useContext } from "react";
import UserContext from "../context/UserContext";

export const Login = () => {
  // Local state for the input fields
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  // Access the global setter function from Context
  const { setUser } = useContext(UserContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Update the global state with the local input data
    setUser({ name, password });
  };

  return (
    <>
      <h2>Login</h2>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="username"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="password"
      />
      <button onClick={handleSubmit}>Login</button>
    </>
  );
};
```

## 5. Get Values in a Child Component

To read the global state, import `useContext` and your `UserContext` again. This time, destructure the `user` object to display the data.

`/src/components/Profile.jsx`

```javascript
import { useContext } from "react";
import UserContext from "../context/UserContext";

const Profile = () => {
  // Access the global user data from Context
  const { user } = useContext(UserContext);

  // Fallback UI if the user hasn't logged in yet
  if (!user) {
    return <div>Please login to continue.</div>;
  }

  // Display the user's name once they log in
  return (
    <div>
      <h2>Welcome, {user.name}!</h2>
    </div>
  );
};

export default Profile;
```
