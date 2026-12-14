import { supabase } from "./common/supabase-client";
import { Hono } from "hono";
import { auth } from "./common/auth/auth";
import { cors } from "hono/cors";

const api = new Hono<{
  Variables: {
    user: typeof auth.$Infer.Session.user;
    session: typeof auth.$Infer.Session.session;
  };
}>();

//--------------------------------------------------------
//                      CORS Config
//--------------------------------------------------------
api.use(
  "*",
  cors({
    origin: (origin) => origin, //Allowing any orign, this simply takes  
    credentials: true,          //req origin and sets cors to accept,
  }),                           // this is needed since Tauri changes
);                              //depending on device ran on.

//--------------------------------------------------------
//                    Better-Auth Routes
//--------------------------------------------------------
api.all("/api/auth/*", (c) => auth.handler(c.req.raw));

//--------------------------------------------------------
//                 Better-Auth Middleware
//--------------------------------------------------------
api.use("/api/tasks/*", async (c, next) => {
  const session = await auth.api.getSession({ headers: c.req.raw.headers });

  if (!session) {
    return c.json({ msg: "Unauthorized" }, 401);
  }

  c.set("user", session.user);
  c.set("session", session.session);
  await next();
});

//--------------------------------------------------------
//               Application Backend Routes
//--------------------------------------------------------

//THIS IS IMPORTANT, the client applications will ping this to
//check if they A - have a network connection and B - that the
//backend is online.
api.get("/health-check", (c) => {
  return c.json({ state: true }, 200);
});

//Create task
api.post("/api/tasks", async (c) => {
  const body = await c.req.json<{ content: string }>();

  const task = {
    userID: c.get("user").id,
    completed: false,
    synced: true,
    content: await body.content,
  };

  const { data, error } = await supabase
    .from("todo")
    .insert(task)
    .select()
    .single();

  if (error) {
    console.error(error);
    return c.json({ msg: "There has been error!" }, 500);
  } else {
    return c.json(data, 201);
  }
});

//Get all tasks
api.get("/api/tasks", async (c) => {
  const { data, error } = await supabase
    .from("todo")
    .select("*")
    .eq("userID", c.get("user").id);

  if (error) {
    console.error(error);
    return c.json({ msg: "There has been error!" }, 500);
  } else {
    return c.json(data, 201);
  }
});

//Get specific task
api.get("/api/tasks/:id", async (c) => {
  const { data, error } = await supabase
    .from("todo")
    .select("*")
    .eq("userID", c.get("user").id)
    .eq("id", c.req.param("id"));

  if (error) {
    console.error(error);
    return c.json({ msg: "There has been error!" }, 500);
  } else {
    return c.json(data, 201);
  }
});

//Delete a task
api.delete("/api/tasks/:id", async (c) => {
  const { data, error } = await supabase
    .from("todo")
    .delete()
    .eq("userID", c.get("user").id)
    .eq("id", c.req.param("id"))
    .select();

  if (error) {
    console.error(error);
    return c.json({ msg: "There has been error!" }, 500);
  } else {
    return c.json(data, 201);
  }
});

//Update a task
api.patch("/api/tasks/:id", async (c) => {
  const body = await c.req.json<{ completed: boolean }>();

  const { data, error } = await supabase
    .from("todo")
    .update({ completed: body.completed })
    .eq("userID", c.get("user").id)
    .eq("id", c.req.param("id"))
    .select();

  if (error) {
    console.error(error);
    return c.json({ msg: "There has been error!" }, 500);
  } else {
    return c.json(data, 201);
  }
});

export default api;
