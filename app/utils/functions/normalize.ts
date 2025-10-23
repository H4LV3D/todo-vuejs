import { translateTodoTitle } from "./translations";

export const normalizeTodo = (item: any) => {
  return {
    id: item.id,
    todo:
      item.todo ||
      item.name ||
      (item.title && translateTodoTitle(item.title, item.id)) ||
      "Untitled",
    completed: item.completed ?? item.status === "DONE" ?? false,
    userId: item.userId ?? item.ownerId ?? null,
    title: item.title || item.todo || item.name || "Untitled",
    name: item.name,
    status: item.status ?? (item.completed ? "DONE" : "PENDING"),
  };
};
