import { useEffect, useState } from "react";

const API = "/api/todos";

function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const res = await fetch(API);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Load failed");
      setTodos(data.todos);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const applyError = (message) => {
    setError(message);
    setTimeout(() => setError(""), 2800);
  };

  const createTodo = async () => {
    const value = task.trim();
    if (!value) {
      applyError("Please enter a task");
      return;
    }

    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task: value })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Create failed");
      setTodos([data.todo, ...todos]);
      setTask("");
    } catch (e) {
      applyError(e.message);
    }
  };

  const toggleTodo = async (todo) => {
    try {
      const res = await fetch(`${API}/${todo.id}/toggle`, { method: "PATCH" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Toggle failed");
      setTodos(todos.map((t) => (t.id === todo.id ? data.todo : t)));
    } catch (e) {
      applyError(e.message);
    }
  };

  const saveEdit = async () => {
    const value = task.trim();
    if (!value) {
      applyError("Please enter a task");
      return;
    }
    try {
      const res = await fetch(`${API}/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task: value })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Update failed");
      setTodos(todos.map((t) => (t.id === editingId ? data.todo : t)));
      setEditingId(null);
      setTask("");
    } catch (e) {
      applyError(e.message);
    }
  };

  const removeTodo = async (id) => {
    try {
      const res = await fetch(`${API}/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Delete failed");
      setTodos(todos.filter((t) => t.id !== id));
    } catch (e) {
      applyError(e.message);
    }
  };

  const startEdit = (todo) => {
    setTask(todo.task);
    setEditingId(todo.id);
  };

  const clearEdit = () => {
    setEditingId(null);
    setTask("");
  };

  return (
    <div className="app-root">
      <div className="glass-card">
        <header className="top-bar">
          <h1>✨ Radiant To-Do Kit</h1>
          <p>Full-stack React + Express with smooth UI and transitions.</p>
        </header>

        <section className="input-zone">
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (editingId ? saveEdit() : createTodo())}
            placeholder="What would you like to complete today?"
          />
          <button onClick={editingId ? saveEdit : createTodo}>{editingId ? "Save" : "Add"}</button>
          {editingId && <button className="cancel" onClick={clearEdit}>Cancel</button>}
        </section>

        {error && <div className="toast error">{error}</div>}

        <section className="list-zone">
          {loading ? (
            <div className="loading">Loading tasks...</div>
          ) : todos.length === 0 ? (
            <div className="e mpty">You're all caught up! Add a new task to get started.</div>
          ) : (
            todos.map((todo) => (
              <article key={todo.id} className={`todo-item ${todo.completed ? "done" : "pending"}`}>
                <div className="todo-content" onClick={() => toggleTodo(todo)}>
                  <span>{todo.task}</span>
                  <span className="status">{todo.completed ? "Completed" : "Pending"}</span>
                </div>
                <div className="todo-actions">
                  <button onClick={() => startEdit(todo)}>Edit</button>
                  <button className="delete" onClick={() => removeTodo(todo.id)}>Delete</button>
                </div>
              </article>
            ))
          )}
        </section>
      </div>
    </div>
  );
}

export default App;
