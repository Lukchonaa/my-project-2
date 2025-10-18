import TodoItem from "./TodoItem";
import { AnimatePresence } from "framer-motion";

export default function TodoList({ todos, onToggle, onDelete }) {
  return (
    <ul className="todo-list">
      <AnimatePresence>
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </AnimatePresence>
    </ul>
  );
}
