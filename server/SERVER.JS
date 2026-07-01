const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "insurance_db"
});

db.connect(err => {
  if (err) console.log("Ошибка БД:", err);
  else console.log("MySQL подключен");
});

app.get("/clients", (req, res) => {
  db.query("SELECT * FROM clients ORDER BY id DESC", (err, result) => {
    if (err) return res.status(500).send(err);
    res.send(result);
  });
});

app.post("/clients", (req, res) => {
  const { name, phone, email, risk } = req.body;

  db.query(
    "INSERT INTO clients (name, phone, email, risk) VALUES (?, ?, ?, ?)",
    [name, phone, email, risk || "low"],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("ok");
    }
  );
});

app.put("/clients/:id", (req, res) => {
  const { name, phone, email, risk } = req.body;

  db.query(
    "UPDATE clients SET name=?, phone=?, email=?, risk=? WHERE id=?",
    [name, phone, email, risk, req.params.id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("updated");
    }
  );
});

app.delete("/clients/:id", (req, res) => {
  db.query("DELETE FROM clients WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.send("deleted");
  });
});
//////////////// TASKS //////////////////

// все задачи (админ)
app.get("/tasks", (req, res) => {
  db.query(
    "SELECT * FROM tasks ORDER BY id DESC",
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.send(result);
    }
  );
});

// задачи пользователя
app.get("/tasks/user/:userId", (req, res) => {
  db.query(
    "SELECT * FROM tasks WHERE user_id=? ORDER BY id DESC",
    [req.params.userId],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.send(result);
    }
  );
});

// добавить
app.post("/tasks", (req, res) => {
  const { title, employeeName, status, deadline, user_id } = req.body;

  db.query(
    "INSERT INTO tasks (title, employeeName, status, deadline, user_id) VALUES (?, ?, ?, ?, ?)",
    [title, employeeName, status, deadline, user_id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("ok");
    }
  );
});

// обновить статус
app.put("/tasks/:id", (req, res) => {
  const { status } = req.body;

  db.query(
    "UPDATE tasks SET status=? WHERE id=?",
    [status, req.params.id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("updated");
    }
  );
});

// удалить
app.delete("/tasks/:id", (req, res) => {
  db.query(
    "DELETE FROM tasks WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("deleted");
    }
  );
});


app.get("/claims", (req, res) => {
  db.query("SELECT * FROM claims ORDER BY id DESC", (err, result) => {
    if (err) return res.status(500).send(err);
    res.send(result);
  });
});

app.put("/claims/:id", (req, res) => {
  const { status } = req.body;

  db.query(
    "UPDATE claims SET status=? WHERE id=?",
    [status || "ожидание", req.params.id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("updated");
    }
  );
});

app.delete("/claims/:id", (req, res) => {
  db.query("DELETE FROM claims WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.send("deleted");
  });
});

app.get("/payments", (req, res) => {
  db.query("SELECT * FROM payments ORDER BY id DESC", (err, result) => {
    if (err) return res.status(500).send(err);
    res.send(result);
  });
});

app.put("/payments/:id", (req, res) => {
  const { status } = req.body;

  db.query(
    "UPDATE payments SET status=? WHERE id=?",
    [status || "ожидание", req.params.id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("updated");
    }
  );
});

app.delete("/payments/:id", (req, res) => {
  db.query(
    "DELETE FROM payments WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("deleted");
    }
  );
});
app.post("/claims", (req, res) => { 
  const { description, sum, fault, amount, status } = req.body;

  db.query(
    "INSERT INTO claims (description, sum, fault, amount, status) VALUES (?, ?, ?, ?, ?)",
    [description, sum, fault, amount, status || "new"],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("ok");
    }
  );
});
app.post("/payments", (req, res) => {
  const { type, related_id, client, amount, status } = req.body;

  if (!type || !related_id || !client || !amount) {
    return res.status(400).send("Ошибка данных");
  }

  db.query(
    "INSERT INTO payments (type, related_id, client, amount, status, created_at) VALUES (?, ?, ?, ?, ?, NOW())",
    [type, related_id, client, amount, status || "ожидание"],
    (err) => {
      if (err) {
        console.log("DB ERROR:", err);
        return res.status(500).send(err);
      }
      res.send("ok");
    }
  );
});
app.get("/policies", (req, res) => {
  db.query("SELECT * FROM policies ORDER BY id DESC", (err, result) => {
    if (err) return res.status(500).send(err);
    res.send(result);
  });
});
app.put("/policies/:id", (req, res) => {
  const { status } = req.body;

  db.query(
    "UPDATE policies SET status=? WHERE id=?",
    [status, req.params.id],
    (err) => {
      if (err) {
        console.log("ERROR:", err);
        return res.status(500).send(err);
      }
      res.send("updated");
    }
  );
});
app.delete("/policies/:id", (req, res) => {
  db.query(
    "DELETE FROM policies WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) {
        console.log("DELETE ERROR:", err);
        return res.status(500).send(err);
      }
      res.send("deleted");
    }
  );
});
app.post("/policies", (req, res) => {
  const { client_name, age, experience, car_type, price, status } = req.body;

  if (!client_name || !age || !experience || !car_type || !price) {
    return res.status(400).send("Нет данных");
  }

  db.query(
    "INSERT INTO policies (client_name, age, experience, car_type, price, status) VALUES (?, ?, ?, ?, ?, ?)",
    [client_name, age, experience, car_type, price, status || "progress"],
    (err, result) => {
      if (err) {
        console.log("INSERT ERROR:", err);
        return res.status(500).send(err);
      }

      console.log("INSERT OK:", result.insertId);
      res.send("ok");
    }
  );
});
app.listen(5000, () => {
  console.log("Server запущен на 5000");
});
