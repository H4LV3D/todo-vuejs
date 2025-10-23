import { getBaseURL } from "~/config/axios";
import type {
  Todo,
  CreateTodoRequest,
  UpdateTodoRequest,
} from "../../types/todo";
import { translateTodoTitle } from "../functions/translations";
import { normalizeTodo } from "../functions/normalize";

const API_BASE_URL = getBaseURL();

const isSetemiAPI = API_BASE_URL.includes("oluwasetemi.dev");
const isDummyApi = API_BASE_URL.includes("dummyjson");
const API_PATH = isSetemiAPI ? "tasks" : "todos";

// Transform API todo to have English titles
function transformTodo(todo: Todo): Todo {
  return {
    ...todo,
    title: translateTodoTitle(todo.title, todo.id),
  };
}

export const todoApi = {
  async getTodos(page = 1): Promise<Todo[]> {
    // Promise<{ data: Todo[]; meta: Record<string, any> }>
    const queryParam = isDummyApi ? `skip=${(page - 1) * 10}` : `page=${page}`;

    const response = await fetch(
      `${API_BASE_URL}/${API_PATH}?limit=100&${queryParam}`
    );
    if (!response.ok) {
      throw new Error("Failed to fetch todos");
    }
    const data = await response.json();
    const rawTodos = data.todos || data.data || data;

    const normalizedTodos = rawTodos.map((item: any) => normalizeTodo(item));

    return normalizedTodos;
  },

  async getTodo(id: number | string): Promise<Todo> {
    const response = await fetch(`${API_BASE_URL}/${API_PATH}/${id}`);
    if (!response.ok) {
      throw new Error("Failed to fetch todo");
    }
    const todo = await response.json();
    return transformTodo(todo);
  },

  async createTodo(todo: CreateTodoRequest): Promise<Todo> {
    const response = await fetch(
      `${API_BASE_URL}/${API_PATH}${isDummyApi ? "/add" : ""}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(todo),
      }
    );
    if (!response.ok) {
      throw new Error("Failed to create todo");
    }
    const newTodo = await response.json();
    // JSONPlaceholder returns id: 201 for new todos, let's make it more realistic
    return { ...newTodo, id: Date.now(), title: todo.title };
  },

  async updateTodo(update: UpdateTodoRequest): Promise<Todo> {
    const response = await fetch(`${API_BASE_URL}/${API_PATH}/${update.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(update),
    });
    if (!response.ok) {
      throw new Error("Failed to update todo");
    }
    const updatedTodo = await response.json();
    return {
      ...updatedTodo,
      title:
        update.title || translateTodoTitle(updatedTodo.title, updatedTodo.id),
    };
  },

  async deleteTodo(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/${API_PATH}/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error("Failed to delete todo");
    }
  },
};
