import { motion } from "framer-motion";
import { FaTrash, FaCheck } from "react-icons/fa";

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.2 }}
      className={`todo-item ${todo.completed ? "completed" : ""}`}
    >
      <span onClick={() => onToggle(todo.id)}>{todo.title}</span>
      <div>
        <button onClick={() => onToggle(todo.id)}><FaCheck /></button>
        <button onClick={() => onDelete(todo.id)}><FaTrash /></button>
      </div>
    </motion.li>
  );
}
