import express, { json } from "express";
import pool from "./config/database.js";

const app = express();

// Middleware to parse JSON bodies
app.use(json());

app.get("/", (req, res) => {
  res.send("Welcome to pizzas API");
});

app.get("/pizzas", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM pizzas");
    res.json(rows);
  } catch (err) {
    console.error("Error fetching pizzas:", err);
    res.status(500).send("Internal server error");
  }
});

// Get a specific pizza by ID
app.get("/pizzas/:id", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM pizzas WHERE id = ?", [req.params.id]);

    if (rows.length === 0) {
      return res.status(404).send("Pizza not found");
    }

    res.json(rows[0]);
  } catch (err) {
    console.error("Error fetching pizza by ID:", err);
    res.status(500).send("Internal server error");
  }
});

// Add a new pizza
app.post("/pizzas", async (req, res) => {
  console.log("Request body:", req.body); // Debug logging

  const { name, price } = req.body;

  if (!name || price === undefined) {
    return res.status(400).send("Missing required fields: name, price");
  }

  try {
    const [result] = await pool.query(
      "INSERT INTO pizzas (id, name, price) VALUES (?, ?, ?)",
      [id,name, price]
    );
    

    res.status(201).json({
      message: "Pizza added successfully",
      id: result.insertId,
      pizza: { name, price }
    });
  } catch (err) {
    console.error("Error inserting pizza:", err);
    res.status(500).send("Internal server error");
  }
});

app.put("/pizzas/:id", async (req, res) => {
  const { name, price } = req.body; 
  if (!name || price === undefined) {
    return res.status(400).send("Missing required fields: name, price");
  }
  try {
    const [result] = await pool.query(
      "UPDATE pizzas SET name = ?, price = ? WHERE id = ?",
      [name, price, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).send("Pizza not found");
    } 
    res.json({ message: "Pizza updated successfully" });
  } catch (err) {
    console.error("Error updating pizza:", err);
    res.status(500).send("Internal server error");
  } 
});

app.delete("/pizzas/:id", async (req, res) => {
  try {
    const [result] = await pool.query("DELETE FROM pizzas WHERE id = ?", [req.params.id]);  
    if (result.affectedRows === 0) {
      return res.status(404).send("Pizza not found");
    }
    res.json({ message: "Pizza deleted successfully" });
  } catch (err) {
    console.error("Error deleting pizza:", err);
    res.status(500).send("Internal server error");
  } 
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});
