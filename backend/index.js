const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let todos = [];
let idCounter = 1;

// Get all todos
app.get("/todos", (req, res) => {
  res.json(todos);
});

// Create a new todo
app.post("/todos", (req, res) => {
  const { text } = req.body;
  const newTodo = { id: idCounter++, text };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// Delete a todo
app.delete("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  todos = todos.filter(todo => todo.id !== id);
  res.status(204).send();
});

// ✨ UPDATE a todo
app.put("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { text } = req.body;
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.text = text;
    res.json(todo);
  } else {
    res.status(404).json({ message: "Todo not found" });
  }
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
