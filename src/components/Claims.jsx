import { useEffect, useState } from "react";
import axios from "axios";

function Claims() {
  const [claims, setClaims] = useState([]);

  const [description, setDescription] = useState("");
  const [sum, setSum] = useState("");
  const [fault, setFault] = useState("");

  useEffect(() => {
    fetchClaims();
  }, []);

  const fetchClaims = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/claims"
      );

      setClaims(res.data);

    } catch (err) {
      console.log("LOAD ERROR:", err);
    }
  };

  // простой расчет выплаты
  const calculateAmount = () => {
    const damage = Number(sum);

    if (!damage) return 0;

    if (fault === "yes") {
      return Math.round(damage * 0.8);
    }

    return damage;
  };

  // ДОБАВИТЬ
  const addClaim = async () => {
    if (!description.trim()) {
      alert("Введите описание");
      return;
    }

    const amount = calculateAmount();

    try {
      await axios.post(
        "http://localhost:5000/claims",
        {
          description,
          sum: Number(sum),
          fault,
          amount,
          status: "ожидание"
        }
      );

      setDescription("");
      setSum("");
      setFault("");

      fetchClaims();

    } catch (err) {
      console.log("ADD ERROR:", err);
      alert("Ошибка добавления");
    }
  };

  // СТАТУС
  const changeStatus = async (claim) => {
    const newStatus =
      claim.status === "выполнено"
        ? "ожидание"
        : "выполнено";

    try {
      await axios.put(
        `http://localhost:5000/claims/${claim.id}`,
        {
          status: newStatus
        }
      );

      fetchClaims();

    } catch (err) {
      console.log("STATUS ERROR:", err);
    }
  };

  // УДАЛЕНИЕ
  const deleteClaim = async (id) => {
    if (!window.confirm("Удалить случай?")) {
      return;
    }

    try {
      await axios.delete(
        `http://localhost:5000/claims/${id}`
      );

      fetchClaims();

    } catch (err) {
      console.log("DELETE ERROR:", err);
    }
  };

  return (
    <div>

      <h1>💥 Страховые случаи</h1>

      {/* форма */}
      <div className="form">

        <input
          placeholder="Описание"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Сумма ущерба"
          value={sum}
          onChange={(e) =>
            setSum(e.target.value)
          }
        />

        <select
          value={fault}
          onChange={(e) =>
            setFault(e.target.value)
          }
        >
          <option value="">
            Кто виноват?
          </option>

          <option value="yes">
            Клиент виноват
          </option>

          <option value="no">
            Клиент не виноват
          </option>

        </select>

        <button onClick={addClaim}>
          💾 Добавить
        </button>

      </div>

      {/* список */}
      {claims.map(claim => (

        <div
          key={claim.id}
          className="item"
        >

          <div>

            <b>
              {claim.description}
            </b>

            <br />

            💰 Ущерб:
            {" "}
            {claim.sum}
            {" "}
            сом

            <br />

            🏦 Выплата:
            {" "}
            {claim.amount}
            {" "}
            сом

            <br />

            {claim.status === "выполнено"
              ? "✅ Завершено"
              : "⏳ В процессе"}

          </div>

          <div className="actions">

            <button
              onClick={() =>
                changeStatus(claim)
              }
            >
              {claim.status === "выполнено"
                ? "↩"
                : "✔"}
            </button>

            <button
              onClick={() =>
                deleteClaim(claim.id)
              }
            >
              ✕
            </button>

          </div>

        </div>

      ))}

    </div>
  );
}

export default Claims;