import { useState } from "react";
import { Link } from "wouter";

import { useTodos } from "../../common/todo_management.ts";

const Overview = () => {
  //New todo content...
  const [content, setContent] = useState("");

  //Local storage hook...
  const { todos, setTodos, sync } = useTodos();

  const addTodo = () => {
    setTodos([
      ...todos,
      { id: -Date.now(), content, completed: false, synced: false },
    ]);
    setContent("");
  };

  const deleteTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, deleted: true, synced: false } : todo,
      ),
    );
  };

  const completeTodo = (id: number, completed: boolean) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed, synced: false } : todo,
      ),
    );
  };

  return (
    <div className="flex flex-col gap-4 max-w-xl mx-auto">
      <h1 className="text-2xl font-semibold">My Todos</h1>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Add a todo..."
          className="flex-1 bg-neutral-800 rounded px-3 py-2"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button
          onClick={addTodo}
          className="bg-blue-600 text-white rounded px-4 py-2"
        >
          Add
        </button>
      </div>

      <ul className="flex flex-col gap-2">
        <button
          onClick={sync}
          className="bg-blue-600 text-white rounded px-4 py-2"
        >
          Sync with remote server...
        </button>
        {todos
          .filter((todo) => !todo.deleted)
          .map((todo) => (
            <li
              key={todo.id}
              className="flex items-center gap-3 bg-neutral-800 rounded px-3 py-2"
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={(e) => completeTodo(todo.id, e.target.checked)}
              />
              <span className="flex-1">{todo.content}</span>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-sm text-red-400"
              >
                Delete
              </button>
            </li>
          ))}
      </ul>

      <div className="absolute bottom-0 left-0 bg-neutral-800 border-t-1 border-neutral-700 w-screen h-25 grid grid-cols-3 items-center">
        <Link
          href="/"
          className="flex flex-col items-center justify-center h-full text-sm font-medium text-neutral-200 hover:text-neutral-100 hover:bg-neutral-700 transition-colors"
        >
          Overview
        </Link>
        <Link
          href="/completed"
          className="flex flex-col items-center justify-center h-full text-sm font-medium text-neutral-400 hover:text-neutral-100 hover:bg-neutral-700 transition-colors"
        >
          Completed
        </Link>
        <Link
          href="/account"
          className="flex flex-col items-center justify-center h-full text-sm font-medium text-neutral-400 hover:text-neutral-100 hover:bg-neutral-700 transition-colors"
        >
          Account
        </Link>
      </div>
    </div>
  );
};

const Completed = () => {
  const { todos: allTodos } = useTodos();
  const todos = allTodos.filter((todo) => todo.completed && !todo.deleted);

  return (
    <div className="flex flex-col gap-4 max-w-xl mx-auto">
      <h1 className="text-2xl font-semibold">Completed</h1>
      <ul className="flex flex-col gap-2">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center gap-3 bg-neutral-800 rounded px-3 py-2"
          >
            <input type="checkbox" defaultChecked={todo.completed} />
            <span>{todo.content}</span>
          </li>
        ))}
      </ul>

      <div className="absolute bottom-0 left-0 bg-neutral-800 border-t-1 border-neutral-700 w-screen h-25 grid grid-cols-3 items-center">
        <Link
          href="/"
          className="flex flex-col items-center justify-center h-full text-sm font-medium text-neutral-400 hover:text-neutral-100 hover:bg-neutral-700 transition-colors"
        >
          Overview
        </Link>
        <Link
          href="/completed"
          className="flex flex-col items-center justify-center h-full text-sm font-medium text-neutral-100 hover:text-neutral-100 hover:bg-neutral-700 transition-colors"
        >
          Completed
        </Link>
        <Link
          href="/account"
          className="flex flex-col text-neutral-400 items-center justify-center h-full text-sm font-medium hover:text-neutral-100 hover:bg-neutral-700 transition-colors"
        >
          Account
        </Link>
      </div>
    </div>
  );
};

export { Completed };
export default Overview;
