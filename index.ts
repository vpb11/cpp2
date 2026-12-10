import { Hono } from "hono";
import { auth } from "./common/auth/auth";
import { cors } from "hono/cors";


//--------------------------------------------------------
//                    Type Interfaces
//--------------------------------------------------------
interface task {
    id?: string,
    title: string,
    content: string,
    deadline: string
};



const api = new Hono;


//--------------------------------------------------------
//                      CORS Config
//--------------------------------------------------------
api.use(
    "/api/auth/*",
    cors({
        origin: "*",
        credentials: true,
    }),
);


//--------------------------------------------------------
//                    Better-Auth Routes
//--------------------------------------------------------
api.all("/api/auth/*", (c) => auth.handler(c.req.raw));






//--------------------------------------------------------
//               Application Backend Routes
//--------------------------------------------------------
api.get("/api/tasks", (c) => {
    
    return c.json({})
})

api.get("/api/tasks/:id", (c) => {

    return c.json({})
})

api.post("/api/tasks/", (c) => {

    return c.json({})
})

api.delete("/api/tasks/:id", (c) => {

    return c.json({})
})

export default api;