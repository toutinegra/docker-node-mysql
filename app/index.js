const express = require("express");
const mysql = require("mysql2");

const app = express();

const dbConfig = {
  host: process.env.DB_HOST,
  port: 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME
};

function connectWithRetry() {
  const db = mysql.createConnection(dbConfig);

  db.connect(err => {
    if (err) {
      console.error("MySQL indisponível, tentando novamente em 5s...");
      setTimeout(connectWithRetry, 5000);
      return;
    }

    console.log("Conectado ao MySQL com sucesso!");

    app.get("/db", (req, res) => {
      db.query("SELECT DATABASE() AS banco, NOW() AS data", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
      });
    });

    app.listen(3000, () => {
      console.log("App rodando na porta 3000");
    });
  });
}

connectWithRetry();
