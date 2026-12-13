import { useEffect, useState } from "react";
import { authClient } from "../auth/auth-client";
import { Link } from "wouter";
import remote_api from "../../common/todo_management";

const Account = () => {
  const { data } = authClient.useSession();

  //Is the remote backend API reachable???
  const [reachable, setReachable] = useState(false);

  //Check that the backend health check can be reached
  const healthCheck = async () => {
    const resp = await remote_api.health_check.ping();
    setReachable(resp);
  };

  useEffect(() => {
    healthCheck();
  }, []);

  return (
    <div className="flex flex-col gap-3 max-w-xl mx-auto">
      <h1 className="text-2xl font-semibold">Account</h1>
      <div className="flex flex-col gap-1 bg-neutral-800 rounded px-4 py-3">
        <p>
          <span className="text-neutral-500">Name:</span> {data?.user.name}
        </p>
        <p>
          <span className="text-neutral-500">Email:</span> {data?.user.email}
        </p>
        <p>
          <span className="text-neutral-500">Joined:</span>{" "}
          {data && new Date(data.user.createdAt).toLocaleDateString()}
        </p>
      </div>
      <button
        onClick={async () => {
          await authClient.signOut();
          localStorage.removeItem("bearer_token");
          localStorage.removeItem("session");
        }}
        className="bg-red-600 text-white rounded px-3 py-2"
      >
        Log out
      </button>
      <p className="text-center text-sm text-neutral-500">
        Backend reachable? : {reachable ? "True" : "False"}
      </p>

      <div className="absolute bottom-0 left-0 bg-neutral-800 border-t-1 border-neutral-700 w-screen h-25 grid grid-cols-3 items-center">
        <Link
          href="/"
          className="flex flex-col items-center justify-center h-full text-sm font-medium text-neutral-400 hover:text-neutral-100 hover:bg-neutral-700 transition-colors"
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
          className="flex flex-col text-neutral-200 items-center justify-center h-full text-sm font-medium hover:text-neutral-100 hover:bg-neutral-700 transition-colors"
        >
          Account
        </Link>
      </div>
    </div>
  );
};

export default Account;
