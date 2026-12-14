import axios from "axios";
import { useLocalStorage } from "usehooks-ts";

export type Todo = {
  id: number;
  content: string;
  completed: boolean;
  synced: boolean;
  deleted?: boolean;
};

const remote_api_client = axios.create({
  baseURL: "http://localhost:3000",
});

//Retrive barer token from local storage on every request, since it updates on
//each backend Better-auth checkin (reading it once at import goes stale).
remote_api_client.interceptors.request.use((config) => {
  config.headers.Authorization = `Bearer ${localStorage.getItem("bearer_token")}`;
  return config;
});

const remote_api = {
  health_check: {
    async ping() {
      var reachable = false;
      await remote_api_client
        .get("/health-check")
        .then(() => {
          reachable = true;
        })
        .catch(() => {
          reachable = false;
        });
      return reachable;
    },
  },
  todo: {
    async get_all() {
      const { data } = await remote_api_client.get<Todo[]>("/api/tasks");
      return data;
    },
    async get(id: string) {
      const { data } = await remote_api_client.get<Todo[]>(`/api/tasks/${id}`);
      return data;
    },
    async delete(id: string) {
      const { data } = await remote_api_client.delete<Todo[]>(
        `/api/tasks/${id}`,
      );
      return data;
    },
    async create(content: string) {
      const { data } = await remote_api_client.post<Todo>("/api/tasks", {
        content,
      });
      return data;
    },
    async update(id: string, completed: boolean) {
      const { data } = await remote_api_client.patch<Todo[]>(
        `/api/tasks/${id}`,
        { completed },
      );
      return data;
    },
  },
};

export function useTodos() {
  const [todos, setTodos] = useLocalStorage<Todo[]>("todos", []);

  async function sync() {
    //Loop over todos stored in local storage
    for (const todo of todos) {
      //Skip over todo tasks that have already
      //synced
      if (todo.synced) continue;
      
      if (todo.deleted) {
        //Delete todo
        await remote_api.todo.delete(String(todo.id));
      } else if (todo.id < 0) {
        //Create todo
        await remote_api.todo.create(todo.content);
      } else {
        //Complete todo
        await remote_api.todo.update(String(todo.id), todo.completed);
      }
    }

    //Once the data is synced, pull the newly synced data
    //along with any other data that has been created on a
    //different client that has synced.
    setTodos(await remote_api.todo.get_all());
  }

  return { todos, setTodos, sync };
}

export default remote_api;
