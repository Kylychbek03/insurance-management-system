import { useState } from "react";
import "./App.css";

import Dashboard from "./components/Dashboard";
import Clients from "./components/Clients";
import Policies from "./components/Policies";
import Claims from "./components/Claims";
import Payments from "./components/Payments";
import Login from "./components/Login";

function App() {
  const [page, setPage] = useState("dashboard");
  const [isAuth, setIsAuth] = useState(
    sessionStorage.getItem("auth") === "true"
  );

  const logout = () => {
    localStorage.removeItem("auth");
    setIsAuth(false);
  };

  if (!isAuth) {
    return <Login onLogin={() => setIsAuth(true)} />;
  }

  return (
    <div>

      <div className="topbar">
        <h2>🛡 Insurance System</h2>

        <div className="nav">
          <button onClick={() => setPage("dashboard")}>Панель</button>
          <button onClick={() => setPage("clients")}>Клиенты</button>
          <button onClick={() => setPage("policies")}>Полисы</button>
          <button onClick={() => setPage("claims")}>Случаи</button>
          <button onClick={() => setPage("payments")}>Платежи</button>
          <button onClick={logout}>🚪 Выйти</button>
        </div>
      </div>

      <div className="content">
        {page === "dashboard" && <Dashboard onNavigate={setPage} />}
        {page === "clients" && <Clients />}
        {page === "policies" && <Policies />}
        {page === "claims" && <Claims />}
        {page === "payments" && <Payments />}
      </div>

    </div>
  );
}

export default App;