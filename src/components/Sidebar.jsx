const Sidebar = ({ setPage }) => {
  return (
    <div className="sidebar">
      <h2>🛡 Insurance</h2>

      <button onClick={() => setPage("dashboard")}>📊 Панель</button>
      <button onClick={() => setPage("clients")}>👤 Клиенты</button>
      <button onClick={() => setPage("policies")}>📄 Полисы</button>
      <button onClick={() => setPage("claims")}>💥 Случаи</button>
      <button onClick={() => setPage("payments")}>💰 Платежи</button>
    </div>
  );
};

export default Sidebar;