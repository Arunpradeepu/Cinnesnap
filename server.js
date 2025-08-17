const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());


const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Arun@2004",
  database: "myapp"
});


app.post("/watchlist", (req, res) => {
  const { title, description, poster } = req.body;

  db.query(
    "INSERT INTO watchlist (title, description, poster) VALUES (?, ?, ?)",
    [title, description, poster],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).send("Error saving to watchlist");
      }
      res.send("Item added to watchlist!");
    }
  );
});


app.get("/watchlist", (req, res) => {
  db.query("SELECT * FROM watchlist", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
