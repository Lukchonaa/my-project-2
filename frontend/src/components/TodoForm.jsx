import { useState } from "react";
import axios from "../api/axiosInstance";
import { toast } from "react-toastify";

export default function TodoForm({ onAdd }) {
  const [title, setTitle] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error("Title is required!");
      return;
    }

    try {
      const res = await axios.post("/todos", { title });
      onAdd(res.data);
      setTitle(""); // clear input
      toast.success("Todo added!");
    } catch {
      toast.error("Failed to add todo");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a new todo..."
      />
      <button type="submit">Add</button>
    </form>
  );
}
