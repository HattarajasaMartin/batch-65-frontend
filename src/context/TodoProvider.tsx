import { useState } from "react";
import type { Todo } from "../types/todo";
import { TodoContext } from "./TodoContext";

export const TodoProvider = ({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element => {
  const [todos, setTodos] = useState<Todo[]>([]); // todos => daftar semua todo
  const [loading, setLoading] = useState(false); // lagi sibuk atau tidak (default = false)
  const [idCounter, setIdCounter] = useState(1); // penomoran otomatis

  const createTodo = (text: string) => { // terima teks
    const newTodo: Todo = { id: idCounter, text, completed: false };
    setTodos((prev) => [newTodo, ...prev]); // todo terbaru taruh paling atas
    setIdCounter((prev) => prev + 1); // jumlah counter terakhir + 1
    setLoading(true); //loading jalan
    setTimeout(() => setLoading(false), 500); // setelah 1/2 detik, loading berhenti 
  };

  const updateTodo = (id: number, text: string) => { 
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text } : todo)), // ambil semua todo, hanya update fieldnya saja (kalau id nya sama)
    );
    setLoading(true);
    setTimeout(() => setLoading(false), 500);
  };

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id)); // buang yang id nya sama atau cocok, sisakan yang lain
    setLoading(true);
    setTimeout(() => setLoading(false), 300);
  };

  // optimistic update
  const toggleComplete = (id: number) => {
    setTodos((prev) => 
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo, // kalau klik(true) => jadi false dan sebaliknya
      ),
    );
  };

  return (
    // semua fungsi todo bisa dipakai sekarang
    <TodoContext.Provider
      value={{
        todos,
        createTodo,
        updateTodo,
        deleteTodo,
        toggleComplete,
        loading,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};
