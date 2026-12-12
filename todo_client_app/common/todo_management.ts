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
  baseURL: "http://localhost:3000/",
  //Retrive barer token from local storage, this updates on each backend Better-auth checkin...
  headers: { Authorization: `Bearer ${localStorage.getItem("bearer_token")}` },
});

const remote_api = {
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
    for (const todo of todos) {
      if (todo.synced) continue;

      if (todo.deleted) {
        await remote_api.todo.delete(String(todo.id));
      } else if (todo.id < 0) {
        await remote_api.todo.create(todo.content);
      } else {
        await remote_api.todo.update(String(todo.id), todo.completed);
      }
    }

    setTodos(await remote_api.todo.get_all());
  }

  return { todos, setTodos, sync };
}

export default remote_api;
