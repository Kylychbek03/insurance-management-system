import { useEffect, useState } from "react";
import axios from "axios";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement);

function Dashboard({ onNavigate }) {
  const [clients, setClients] = useState([]);
  const [policies, setPolicies] = useState([]);
  const [claims, setClaims] = useState([]);
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    axios.get("http://localhost:5000/clients").then(res => setClients(res.data));
    axios.get("http://localhost:5000/policies").then(res => setPolicies(res.data));
    axios.get("http://localhost:5000/claims").then(res => setClaims(res.data));
    axios.get("http://localhost:5000/payments").then(res => setPayments(res.data));
  };

  const totalIncome = payments.reduce((sum, p) => {
    if (p.status === "выполнено") return sum + Number(p.amount);
    return sum;
  }, 0);

  const chartData = {
    labels: ["Клиенты", "Полисы", "Случаи"],
    datasets: [
      {
        data: [clients.length, policies.length, claims.length],
        backgroundColor: ["#3b82f6", "#22c55e", "#f59e0b"]
      }
    ]
  };

  return (
    <div className="dashboard">

      <h1>📊 Панель управления</h1>

      {/* 🔥 KPI */}
      <div className="dashboard-cards">
        <div className="card blue">{clients.length}<span>Клиенты</span></div>
        <div className="card green">{policies.length}<span>Полисы</span></div>
        <div className="card orange">{claims.length}<span>Случаи</span></div>
        <div className="card red">{totalIncome} сом<span>Доход</span></div>
      </div>

      {/* 🔥 ОСНОВНОЙ БЛОК */}
      <div className="dashboard-main">

        {/* 🔥 БЫСТРЫЕ ДЕЙСТВИЯ */}
        <div className="quick-actions">
          <h3>⚡ Управление</h3>

          <button onClick={() => onNavigate("clients")}>
            👤 Клиенты
          </button>

          <button onClick={() => onNavigate("policies")}>
            📄 Полисы
          </button>

          <button onClick={() => onNavigate("claims")}>
            💥 Случаи
          </button>

          <button onClick={() => onNavigate("payments")}>
            💰 Платежи
          </button>
        </div>

        {/* 🔥 ГРАФИК */}
        <div className="dashboard-chart">
          <Bar
            data={chartData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: { legend: { display: false } },
              scales: { y: { beginAtZero: true } }
            }}
          />
        </div>

      </div>

    </div>
  );
}

export default Dashboard;