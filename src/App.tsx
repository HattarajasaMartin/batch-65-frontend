import "./App.css";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { useTodo } from "./hooks/useTodo";

function App() {
  const { todos } = useTodo();
  const done = todos.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col items-center px-6 py-20">
      <div className="w-full max-w-xl">
        <div className="mb-12">
          <h1 className="text-4xl font-light tracking-tight text-stone-800 mb-2">
            my tasks
          </h1>
          <p className="text-sm text-stone-400 font-mono">
            {done}/{todos.length} completed
          </p>
        </div>

        <TodoForm />
        <TodoList />
      </div>
    </div>
  );
}

export default App;
