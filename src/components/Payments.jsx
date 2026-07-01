import { useEffect, useState } from "react";
import axios from "axios";

function Payments() {
  const [payments, setPayments] = useState([]);
  const [policies, setPolicies] = useState([]);
  const [claims, setClaims] = useState([]);

  const [type, setType] = useState("policy");
  const [selectedId, setSelectedId] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const paymentsRes = await axios.get("http://localhost:5000/payments");
      const policiesRes = await axios.get("http://localhost:5000/policies");
      const claimsRes = await axios.get("http://localhost:5000/claims");

      setPayments(paymentsRes.data);
      setPolicies(policiesRes.data);
      setClaims(claimsRes.data);

    } catch (err) {
      console.log("LOAD ERROR:", err);
    }
  };

  // ДОБАВИТЬ
  const addPayment = async () => {
    if (!selectedId) {
      alert("Выберите элемент");
      return;
    }

    let client = "";
    let amount = 0;

    if (type === "policy") {
      const p = policies.find(x => x.id == selectedId);

      if (!p) {
        alert("Полис не найден");
        return;
      }

      client = p.client_name;
      amount = p.price;
    }

    if (type === "claim") {
      const c = claims.find(x => x.id == selectedId);

      if (!c) {
        alert("Случай не найден");
        return;
      }

      // вместо "Случай #10"
      client = c.description || `Страховой случай`;
      amount = c.amount;
    }

    try {
      await axios.post("http://localhost:5000/payments", {
        type,
        related_id: Number(selectedId),
        client,
        amount,
        status: "ожидание"
      });

      setSelectedId("");
      fetchData();

    } catch (err) {
      console.log("ADD ERROR:", err);
      alert("Ошибка добавления");
    }
  };

  // СМЕНИТЬ СТАТУС
  const changeStatus = async (payment) => {
    const newStatus =
      payment.status === "выполнено"
        ? "ожидание"
        : "выполнено";

    try {
      await axios.put(
        `http://localhost:5000/payments/${payment.id}`,
        { status: newStatus }
      );

      fetchData();

    } catch (err) {
      console.log("STATUS ERROR:", err);
    }
  };

  // УДАЛИТЬ
  const deletePayment = async (id) => {
    if (!window.confirm("Удалить платеж?")) return;

    try {
      await axios.delete(
        `http://localhost:5000/payments/${id}`
      );

      fetchData();

    } catch (err) {
      console.log("DELETE ERROR:", err);
    }
  };

  return (
    <div>
      <h1>💰 Платежи</h1>

      {/* форма */}
      <div className="form">

        <select
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            setSelectedId("");
          }}
        >
          <option value="policy">Оплата полиса</option>
          <option value="claim">Страховая выплата</option>
        </select>

        <select
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
        >
          <option value="">Выбрать</option>

          {type === "policy" &&
            policies.map(p => (
              <option key={p.id} value={p.id}>
                {p.client_name} — {p.price} сом
              </option>
            ))
          }

          {type === "claim" &&
            claims.map(c => (
              <option key={c.id} value={c.id}>
                {c.description} — {c.amount} сом
              </option>
            ))
          }

        </select>

        <button onClick={addPayment}>
          💾 Добавить
        </button>

      </div>

      {/* список */}
      {payments.map(payment => (

        <div key={payment.id} className="item">

          <div>
            <b>
              {payment.type === "policy"
                ? "📄 Полис"
                : "💥 Выплата"}
            </b>

            <br />

            👤 {payment.client}

            <br />

            💰 {payment.amount} сом

            <br />

            {payment.status === "выполнено"
              ? "✅ Оплачено"
              : "⏳ В ожидании"}
          </div>

          <div className="actions">

            <button
              onClick={() => changeStatus(payment)}
            >
              {payment.status === "выполнено"
                ? "↩"
                : "✔"}
            </button>

            <button
              onClick={() => deletePayment(payment.id)}
            >
              ✕
            </button>

          </div>

        </div>

      ))}

    </div>
  );
}

export default Payments;