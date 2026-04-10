import React, { useState } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [login, setLogin] = useState(false);

  const handleLogin = () => {
    if (username && password) {
      setLogin(true);
    } else {
      alert("Please enter username and password");
    }
  };

  return (
    <div className="container">
      {!login ? (
        <div className="card">
          <h1 className="title">Welcome Back 👋</h1>
          <p className="subtitle">Please login to continue</p>

          <input
            type="text"
            placeholder="Enter Username"
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={handleLogin}>Login</button>
        </div>
      ) : (
        <div className="card welcome">
          <h1>🎉 Welcome</h1>
          <p>You have successfully logged in</p>
        </div>
      )}
    </div>
  );
}

export default App;