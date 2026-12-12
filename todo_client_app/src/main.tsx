import ReactDOM from "react-dom/client";
import { Redirect, Route, useLocation } from "wouter";
import Overview, { Completed } from "./pages/overview";
import Account from "./pages/account";
import "./global.css";
import { Login, Register } from "./pages/authpages";
import { authClient } from "./auth/auth-client";

const AuthRedirect = () => {
  const [location] = useLocation();
  const { data: session, isPending, isRefetching } = authClient.useSession();

  if (!isPending && !isRefetching && session == null && !location.startsWith("/auth"))
    return <Redirect to="/auth/register" />;
  return null;
};

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <main className="p-8 bg-neutral-900 text-neutral-300 h-screen w-screen">
    <AuthRedirect />
    <Route path="/" component={Overview} />
    <Route path="/completed" component={Completed} />
    <Route path="/account" component={Account} />
    <Route path="/auth/login" component={Login} />
    <Route path="/auth/register" component={Register} />
  </main>,
);
