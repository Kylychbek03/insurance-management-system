import { useEffect, useState } from "react";
import axios from "axios";

function Policies() {
  const [policies, setPolicies] = useState([]);

  const [age, setAge] = useState("");
  const [experience, setExperience] = useState("");
  const [carType, setCarType] = useState("");
  const [client, setClient] = useState("");

  const [price, setPrice] = useState(0);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchPolicies();
  }, []);

  const fetchPolicies = () => {
    axios.get("http://localhost:5000/policies")
      .then(res => setPolicies(res.data))
      .catch(err => console.log(err));
  };

  // 💰 расчет
  const calculatePrice = () => {
    if (!age || !experience || !carType) {
      setShowModal(true);
      return;
    }

    let base = 5000;

    let ageCoef = age < 21 ? 1.5 : 1;
    let expCoef = experience < 2 ? 1.3 : 1;

    let carCoef = 1;
    if (carType === "SUV") carCoef = 1.2;
    if (carType === "sport") carCoef = 1.5;
    if (carType === "truck") carCoef = 1.4;
    if (carType === "bus") carCoef = 1.6;

    const result = base * ageCoef * expCoef * carCoef;
    setPrice(Math.round(result));
  };

  // ➕ сохранить
  const savePolicy = () => {
    if (!client || !age || !experience || !carType) {
      setShowModal(true);
      return;
    }

    let base = 5000;
    let ageCoef = age < 21 ? 1.5 : 1;
    let expCoef = experience < 2 ? 1.3 : 1;

    let carCoef = 1;
    if (carType === "SUV") carCoef = 1.2;
    if (carType === "sport") carCoef = 1.5;
    if (carType === "truck") carCoef = 1.4;
    if (carType === "bus") carCoef = 1.6;

    const finalPrice = Math.round(base * ageCoef * expCoef * carCoef);

    axios.post("http://localhost:5000/policies", {
      client_name: client,
      age: Number(age),
      experience: Number(experience),
      car_type: carType,
      price: finalPrice,
      status: "progress"
    })
    .then(fetchPolicies)
    .catch(err => console.log(err));

    // очистка
    setClient("");
    setAge("");
    setExperience("");
    setCarType("");
    setPrice(0);
  };

  const changeStatus = (p) => {
  console.log("CLICK STATUS", p);

  const newStatus = p.status === "done" ? "progress" : "done";

  axios.put(`http://localhost:5000/policies/${p.id}`, {
    status: newStatus
  })
  .then(() => {
    console.log("UPDATED");
    fetchPolicies();
  })
  .catch(err => console.log("ERROR:", err));
};

  const deletePolicy = (id) => {
  console.log("DELETE", id);

  axios.delete(`http://localhost:5000/policies/${id}`)
    .then(() => {
      console.log("DELETED");
      fetchPolicies();
    })
    .catch(err => console.log("ERROR:", err));
};


  // текст статуса
  const getStatus = (status) => {
    if (status === "done") return "✅ Завершено";
    if (status === "progress") return "⏳ В процессе";
    return "⏳ Ожидание";
  };

  return (
    <div>
      <h1>📄 Полисы ОСАГО</h1>

      <div className="form">
        <input
          placeholder="Клиент"
          value={client}
          onChange={e => setClient(e.target.value)}
        />

        <input
          type="number"
          placeholder="Возраст"
          value={age}
          onChange={e => setAge(e.target.value)}
        />

        <input
          type="number"
          placeholder="Стаж"
          value={experience}
          onChange={e => setExperience(e.target.value)}
        />

        <select value={carType} onChange={e => setCarType(e.target.value)}>
          <option value="">Тип авто</option>
          <option value="sedan">Седан</option>
          <option value="SUV">SUV</option>
          <option value="sport">Спорт</option>
          <option value="truck">Грузовой</option>
          <option value="bus">Автобус</option>
        </select>

        <button onClick={calculatePrice}>Рассчитать</button>
        <button onClick={savePolicy}>Сохранить</button>
      </div>
      
      <h3>💰 Стоимость: {price} сом</h3>

      <h2>📋 Список полисов</h2>

      {policies.map(p => (
        <div key={p.id} className="item">
          <div>
            <b>{p.client_name}</b><br />
            🚗 {p.car_type}<br />
            👤 {p.age} лет<br />
            🎓 {p.experience} лет<br />
            💰 {p.price} сом<br />
            {getStatus(p.status)}
          </div>

          <div className="actions">
            <button
              className={`btn small ${p.status === "done" ? "btn-gray" : "btn-blue"}`}
              onClick={() => changeStatus(p)}
            >
              {p.status === "done" ? "↩" : "✔"}
            </button>

            <button
              className="btn small btn-red"
              onClick={() => deletePolicy(p.id)}
            >
              ✕
            </button>
          </div>
        </div>
      ))}

      {/* 🔥 МОДАЛКА */}
      {showModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowModal(false)} // закрытие по клику вне окна
        >
          <div
            className="modal-box"
            onClick={(e) => e.stopPropagation()} // чтобы не закрывалось при клике внутри
          >
            <h3>⚠ Ошибка</h3>
            <p>Пожалуйста, заполните все поля</p>

            <button onClick={() => setShowModal(false)}>
              ОК
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Policies;