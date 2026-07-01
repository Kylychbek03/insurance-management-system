import { useState } from "react";

function Login({ onLogin }) {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (login === "aijamal" && password === "1234") {
      sessionStorage.setItem("auth", "true");
      onLogin();
    } else {
      setError("Неверный логин или пароль");
    }
  };

  return (
    <div className="login-page">

      <div className="login-box">
        <h1>🛡 Insurance System</h1>
        <p>Вход в систему</p>

        <input
          placeholder="Логин"
          value={login}
          onChange={(e) => setLogin(e.target.value)}
        />

        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Войти</button>

        {error && <span className="error">{error}</span>}
      </div>

    </div>
  );
}

export default Login;