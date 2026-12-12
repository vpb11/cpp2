import { Link } from "wouter";

const Overview = () => {
  return (
    <div className="flex flex-col gap-4 max-w-xl mx-auto">
      <h1 className="text-2xl font-semibold">My Todos</h1>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Add a todo..."
          className="flex-1 bg-neutral-800 rounded px-3 py-2"
        />
        <button className="bg-blue-600 text-white rounded px-4 py-2">
          Add
        </button>
      </div>
      <ul className="flex flex-col gap-2">
        <li className="flex items-center gap-3 bg-neutral-800 rounded px-3 py-2">
          <input type="checkbox" />
          <span>Example todo</span>
        </li>
      </ul>

      <div className="absolute bottom-0 left-0 bg-neutral-800 border-t-1 border-neutral-700 w-screen h-25 grid grid-cols-3 items-center">
        <Link
          href="/"
          className="flex flex-col items-center justify-center h-full text-sm font-medium text-neutral-200 hover:text-neutral-100 hover:bg-neutral-700 transition-colors"
        >
          Overview
        </Link>
        <Link
          href="/"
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

export default Overview;
