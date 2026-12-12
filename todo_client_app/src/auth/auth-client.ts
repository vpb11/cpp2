import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: "http://localhost:3000",
  fetchOptions: {
    auth: {
      type: "Bearer",
      token: () => localStorage.getItem("bearer_token") || "",
    },
    //Better-auth custom fetch
    customFetchImpl: (input, init) =>
      //Fetch session but on error resolve to return loc storage
      fetch(input, init).catch(
        () => new Response(localStorage.getItem("session") ?? "null"),
      ),
    onSuccess: (ctx) => {
      const token = ctx.response.headers.get("set-auth-token");
      if (token) localStorage.setItem("bearer_token", token);
      if (ctx.data?.session)
        localStorage.setItem("session", JSON.stringify(ctx.data));
    },
  },
});
