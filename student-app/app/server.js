const express = require("express");
const mysql = require("mysql2");
const app = express();

app.use(express.json());
app.use(express.static("public"));

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect(err => {
  if (err) throw err;
  console.log("Connected to MySQL");
});

app.post("/students", (req, res) => {
  const { name, age, roll } = req.body;
  db.query(
    "INSERT INTO students (name, age, roll) VALUES (?, ?, ?)",
    [name, age, roll],
    () => res.send("OK")
  );
});

app.listen(8080, () => console.log("App running on port 8080"));

