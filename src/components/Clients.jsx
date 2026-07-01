import { useEffect, useState } from "react";
import axios from "axios";

function Clients() {
  const [clients, setClients] = useState([]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [search, setSearch] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // загрузка
  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = () => {
    axios.get("http://localhost:5000/clients")
      .then(res => {
        // 🔥 новые сверху
        const sorted = res.data.sort((a, b) => b.id - a.id);
        setClients(sorted);
      });
  };

  // риск
  const calculateRisk = () => {
    let score = 0;

    if (!phone) score += 2;
    if (!email) score += 1;
    if (name.length < 3) score += 1;

    if (score >= 3) return "high";
    if (score === 2) return "medium";
    return "low";
  };

  // добавить / обновить
  const addClient = () => {
    if (!name.trim()) return;

    const risk = calculateRisk();

    if (editingId) {
      axios.put(`http://localhost:5000/clients/${editingId}`, {
        name,
        phone,
        email,
        risk
      }).then(() => {
        fetchClients();
        closeModal(); // 🔥 закрыть
      });
    } else {
      axios.post("http://localhost:5000/clients", {
        name,
        phone,
        email,
        risk
      }).then(() => fetchClients());
    }

    setName("");
    setPhone("");
    setEmail("");
  };

  // открыть модалку
  const editClient = (c) => {
    setEditingId(c.id);
    setName(c.name);
    setPhone(c.phone);
    setEmail(c.email);
    setIsModalOpen(true);
  };

  // закрыть
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);

    setName("");
    setPhone("");
    setEmail("");
  };

  // удалить
  const deleteClient = (id) => {
    axios.delete(`http://localhost:5000/clients/${id}`)
      .then(() => fetchClients());
  };

  // риск текст
  const getRisk = (risk) => {
    if (risk === "low") return "🟢 Низкий";
    if (risk === "medium") return "🟡 Средний";
    if (risk === "high") return "🔴 Высокий";
    return "—";
  };

  // поиск
  const filteredClients = clients.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>👤 Клиенты</h1>

      {/* поиск */}
      <input
        placeholder="Поиск клиента..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* добавление */}
      <div className="form">
        <input
          placeholder="Имя"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Телефон"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button onClick={addClient}>
          + Добавить
        </button>
      </div>

      {/* список */}
      {filteredClients.map(c => (
        <div key={c.id} className="item">
          <div>
            <b>{c.name}</b><br />
            <small>📞 {c.phone || "нет"}</small><br />
            <small>📧 {c.email || "нет"}</small><br />
            <small>Риск: {getRisk(c.risk)}</small>
          </div>

          <div className="actions">
            <button onClick={() => editClient(c)}>✏</button>
            <button onClick={() => deleteClient(c.id)}>❌</button>
          </div>
        </div>
      ))}

      {/* 🔥 МОДАЛКА */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>✏ Редактирование клиента</h2>

            <input
              placeholder="Имя"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              placeholder="Телефон"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            <input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <div className="modal-actions">
              <button className="btn-green" onClick={addClient}>
                💾 Сохранить
              </button>

              <button className="btn-red" onClick={closeModal}>
                ✖ Отмена
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Clients;