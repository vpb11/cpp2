import type { FormEvent } from "react";
import { authClient } from "../auth/auth-client";
import { Link, useLocation } from "wouter";

const Login = () => {
  const [, navigate] = useLocation();
  const { refetch } = authClient.useSession();
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const { error } = await authClient.signIn.email({
      email: data.get("email") as string,
      password: data.get("password") as string,
    });
    if (error) return console.error(error);
    await refetch();
    navigate("/");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col justify-center gap-3 max-w-sm h-full mx-auto"
    >
      <h1 className="text-2xl font-semibold">Log in</h1>
      <p className="text-neutral-400">Log in to see your todos.</p>
      <input
        name="email"
        type="email"
        placeholder="Email"
        className="bg-neutral-800 rounded px-3 py-2"
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        className="bg-neutral-800 rounded px-3 py-2"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white rounded px-3 py-2"
      >
        Log in
      </button>
      <p className="text-sm text-neutral-400">
        No account?{" "}
        <Link href="/auth/register" className="text-blue-400">
          Sign up
        </Link>
      </p>
    </form>
  );
};

const Register = () => {
  const [, navigate] = useLocation();
  const { refetch } = authClient.useSession();
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const { error } = await authClient.signUp.email({
      name: data.get("name") as string,
      email: data.get("email") as string,
      password: data.get("password") as string,
    });
    if (error) return console.error(error);
    await refetch();
    navigate("/");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col justify-center gap-3 max-w-sm h-full mx-auto"
    >
      <h1 className="text-2xl font-semibold">Sign up</h1>
      <p className="text-neutral-400">
        Create an account to start making todos.
      </p>
      <input
        name="name"
        type="text"
        placeholder="Name"
        className="bg-neutral-800 rounded px-3 py-2"
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        className="bg-neutral-800 rounded px-3 py-2"
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        className="bg-neutral-800 rounded px-3 py-2"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white rounded px-3 py-2"
      >
        Sign up
      </button>
      <p className="text-sm text-neutral-400">
        Already have an account?{" "}
        <Link href="/auth/login" className="text-blue-400">
          Log in
        </Link>
      </p>
    </form>
  );
};

export { Login, Register };
