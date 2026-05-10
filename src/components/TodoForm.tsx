import { useState } from "react";
import { useTodo } from "../hooks/useTodo";

export default function TodoForm() {
  const [text, setText] = useState("");
  const { createTodo, loading } = useTodo();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    createTodo(text.trim());
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-10">
      <div className="flex gap-3 bg-white border border-stone-200 rounded-2xl px-5 py-3.5 shadow-sm focus-within:border-violet-400 focus-within:ring-2 focus-within:ring-violet-100 transition-all">
        <span className="text-stone-300 flex items-center text-lg">✎</span>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="add a new task..."
          disabled={loading}
          className="flex-1 bg-transparent outline-none text-base text-stone-700 placeholder:text-stone-300 py-1"
        />
        <button
          type="submit"
          disabled={loading || !text.trim()}
          className="text-sm px-5 py-2 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 text-white font-medium hover:from-violet-600 hover:to-indigo-600 disabled:from-stone-200 disabled:to-stone-200 disabled:text-stone-400 transition-all cursor-pointer disabled:cursor-default shadow-sm"
        >
          {loading ? "..." : "+ add"}
        </button>
      </div>
    </form>
  );
}