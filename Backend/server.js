const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
 app.use(cors(({
origin: "http://localhost:5173", credentials: true
 })));
app.use(bodyParser.json());
app.use(cors());
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "sanju",
  database: "employees",
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("Connected to database.");
  }
});

app.post("/postemployees", (req, res) => {
  const { name, salary, number } = req.body;
  const sql = "INSERT INTO employee (name, salary, number) values (?,?,?)";
  db.query(sql, [name, salary, number], (err, result) => {
    if (err) {
      console.error("Error inserting employee:", err);
      res.status(500).send("Error inserting employee");
    } else {
      res.status(200).send("Student added successfully");
    }
  });
});

app.get("/employees", (req, res) => {
  const sql = "SELECT * from employee";
  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error fetching students:", err);
      res.status(500).send("Error fetching students");
    } else {
      res.status(200).json(result);
    }
  });
});

app.put("/employees/:id", (req, res) => {
  const { id } = req.params;
  const {name, salary, number } = req.body;
  const sql = "UPDATE employee SET name=?, salary=?, number=? WHERE id=?";
  db.query(sql, [name, salary, number, id], (err, result) => {
    if (err) {
      console.error("Error updating student:", err);
      res.status(500).send("Error updating student");
    } else {
      res.status(200).send("Student updated successfully");
    }
  });
});

app.delete("/employees/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM employee WHERE id=?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error deleting student:", err);
      res.status(500).send("Error deleting student");
    } else {
      res.status(200).send("Student deleted successfully");
    }
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});