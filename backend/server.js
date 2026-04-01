import express from "express";
import cors from "cors";
import { v4 as uuidv4 } from "uuid";

const app = express();
const PORT = process.env.PORT || 4001; 

app.use(cors());
app.use(express.json());

let todos = [
  { id: uuidv4(), task: "Set up the project", completed: true },
  { id: uuidv4(), task: "Build a gorgeous to-do UI", completed: false },
  { id: uuidv4(), task: "Connect frontend and backend", completed: false }
];

app.get("/api/todos", (req, res) => {
  res.json({ success: true, todos });
});

app.post("/api/todos", (req, res) => {
  const task = (req.body.task || "").trim();
  if (!task) {
    return res.status(400).json({ success: false, message: "Task cannot be empty" });
  }
  const newTodo = { id: uuidv4(), task, completed: false };
  todos.unshift(newTodo);
  res.status(201).json({ success: true, todo: newTodo });
});

app.put("/api/todos/:id", (req, res) => {
  const { id } = req.params;
  const task = (req.body.task || "").trim();
  const todo = todos.find((t) => t.id === id);
  if (!todo) return res.status(404).json({ success: false, message: "Todo not found" });
  if (!task) return res.status(400).json({ success: false, message: "Task cannot be empty" });
  todo.task = task;
  res.json({ success: true, todo });
});

app.patch("/api/todos/:id/toggle", (req, res) => {
  const { id } = req.params;
  const todo = todos.find((t) => t.id === id);
  if (!todo) return res.status(404).json({ success: false, message: "Todo not found" });
  todo.completed = !todo.completed;
  res.json({ success: true, todo });
});

app.delete("/api/todos/:id", (req, res) => {
  const { id } = req.params;
  const originalLength = todos.length;
  todos = todos.filter((t) => t.id !== id);
  if (todos.length === originalLength) {
    return res.status(404).json({ success: false, message: "Todo not found" });
  }
  res.json({ success: true });
});

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Unknown route" });
});

app.listen(PORT, () => {
  console.log(`To-Do backend listening on http://localhost:${PORT}`);
});
