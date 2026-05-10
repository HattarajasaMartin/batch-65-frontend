import React, { useState } from "react";
import type { Todo } from "../App";

// Props type
interface TodoListProps {
  todos: Todo[];
}

const TodoList: React.FC<TodoListProps> = ({ todos }) => {
  // State untuk menyimpan todo
  const [todoList, setTodoList] = useState<Todo[]>(todos);

  // Toggle completed
  const toggleCompleted = (id: number) => {
    const updatedTodos = todoList.map((todo) =>
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    );

    setTodoList(updatedTodos);
  };

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {todoList.map((todo) => (
        <li
          key={todo.id}
          onClick={() => toggleCompleted(todo.id)}
          style={{
            cursor: "pointer",
            marginBottom: "10px",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "8px",

            //  Conditional rendering style
            textDecoration: todo.completed ? "line-through" : "none",
            backgroundColor: todo.completed ? "#e0e0e0" : "#fff",
            color: todo.completed ? "#888" : "#000",
          }}
        >
          {todo.text}
        </li>
      ))}
    </ul>
  );
};

export default TodoList;