import { useState } from "react";
import { useTodo } from "../hooks/useTodo";
import type { Todo } from "../types/todo";

export default function TodoList() {
  const { todos, updateTodo, deleteTodo, toggleComplete } = useTodo();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  const handleEditStart = (id: number, text: string) => {
    setEditingId(id);
    setEditText(text);
  };

  const handleEditSave = (id: number) => {
    if (!editText.trim()) return;
    updateTodo(id, editText.trim());
    setEditingId(null);
  };

  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center pt-16 gap-3">
        <div className="w-16 h-16 rounded-full bg-violet-50 flex items-center justify-center text-2xl">📝</div>
        <p className="text-base text-stone-300">no tasks yet</p>
      </div>
    );
  }

  const active = todos.filter((t) => !t.completed);
  const done = todos.filter((t) => t.completed);

  const renderItem = (todo: Todo) => (
    <li
      key={todo.id}
      className="group flex items-center gap-4 bg-white border border-stone-100 rounded-2xl px-5 py-4 mb-3 shadow-sm hover:border-violet-200 hover:shadow-md transition-all"
    >
      {/* Checkbox */}
      <button
        onClick={() => toggleComplete(todo.id)}
        className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all cursor-pointer
          ${todo.completed
            ? "bg-emerald-100 border-emerald-400"
            : "border-stone-300 hover:border-violet-400"
          }`}
      >
        {todo.completed && (
          <svg width="9" height="9" viewBox="0 0 8 8" fill="none">
            <path d="M1 4l2 2 4-4" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      {/* Text / Edit */}
      {editingId === todo.id ? (
        <input
          autoFocus
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleEditSave(todo.id);
            if (e.key === "Escape") setEditingId(null);
          }}
          className="flex-1 outline-none text-base text-stone-700 border-b-2 border-violet-300 pb-1 bg-transparent"
        />
      ) : (
        <span className={`flex-1 text-base transition-colors ${todo.completed ? "line-through text-stone-300" : "text-stone-700"}`}>
          {todo.text}
        </span>
      )}

      {/* Actions */}
      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        {editingId === todo.id ? (
          <>
            <ActionBtn onClick={() => handleEditSave(todo.id)} className="text-emerald-500 hover:bg-emerald-50">save</ActionBtn>
            <ActionBtn onClick={() => setEditingId(null)} className="text-stone-400 hover:bg-stone-50">cancel</ActionBtn>
          </>
        ) : (
          <>
            <ActionBtn onClick={() => handleEditStart(todo.id, todo.text)} className="text-violet-400 hover:text-violet-600 hover:bg-violet-50">edit</ActionBtn>
            <ActionBtn onClick={() => deleteTodo(todo.id)} className="text-red-300 hover:text-red-500 hover:bg-red-50">delete</ActionBtn>
          </>
        )}
      </div>
    </li>
  );

  return (
    <div>
      {active.length > 0 && (
        <>
          <p className="text-xs text-stone-300 uppercase tracking-widest font-mono mb-4">
            tasks · {active.length}
          </p>
          <ul className="p-0 list-none">{active.map(renderItem)}</ul>
        </>
      )}

      {done.length > 0 && (
        <>
          <p className="text-xs text-stone-300 uppercase tracking-widest font-mono mt-8 mb-4">
            done · {done.length}
          </p>
          <ul className="p-0 list-none">{done.map(renderItem)}</ul>
        </>
      )}
    </div>
  );
}

function ActionBtn({
  onClick,
  className,
  children,
}: {
  onClick: () => void;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`text-sm px-3 py-1.5 rounded-lg cursor-pointer transition-all bg-transparent border-none ${className}`}
    >
      {children}
    </button>
  );
}