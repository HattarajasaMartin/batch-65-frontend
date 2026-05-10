import React from "react";
import TodoList from "./components/TodoList";
import "./App.css";

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

const App: React.FC = () => {
  const todos: Todo[] = [
    { id: 1, text: "Belajar React TS", completed: false },
    { id: 2, text: "Kerjakan tugas checkpoint", completed: true },
    { id: 3, text: "Push ke GitHub", completed: false },
  ];

  return (
    <div className="container">
      <h1 className="title">To-Do List ✅</h1>
      <TodoList todos={todos} />
    </div>
  );
};

export default App;