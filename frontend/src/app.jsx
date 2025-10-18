import { useEffect, useState } from "react";
import axios from "./api/axiosInstance";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  const [todos, setTodos] = useState([]);

  const fetchTodos = async () => {
    try {
      const res = await axios.get("/todos");
      setTodos(res.data);
    } catch {
      toast.error("Failed to fetch todos");
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleAdd = (newTodo) => setTodos([...todos, newTodo]);

  const handleToggle = async (id) => {
    try {
      const res = await axios.put(`/todos/${id}`);
      setTodos(todos.map((t) => (t.id === id ? res.data : t)));
    } catch {
      toast.error("Failed to update todo");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/todos/${id}`);
      setTodos(todos.filter((t) => t.id !== id));
      toast.info("Todo deleted");
    } catch {
      toast.error("Failed to delete todo");
    }
  };

  return (
    <div className="app">
      <h1>Todo List</h1>
      <TodoForm onAdd={handleAdd} />
      <TodoList todos={todos} onToggle={handleToggle} onDelete={handleDelete} />
      <ToastContainer position="top-center" />
    </div>
  );
}
