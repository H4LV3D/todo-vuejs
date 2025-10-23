export enum TodoStatus {
  TODO = "TODO",
  IN_PROGRESS = "IN_PROGRESS",
  DONE = "DONE",
  CANCELLED = "CANCELLED",
}
export interface Todo {
  id: number;
  userId: number;

  title: string;
  todo?: string;
  name?: string;

  description?: string;
  status?: TodoStatus;
  completed: boolean;
}

export interface CreateTodoRequest {
  id: string;
  userId: number;

  title: string;
  todo?: string;
  name?: string;

  description?: string;
  status?: TodoStatus;
  completed: boolean;
}

export interface UpdateTodoRequest {
  id: number;
  name?: string;
  title?: string;
  completed?: boolean;
  status?: TodoStatus;
}

export type FilterType = "all" | "completed" | "incomplete";
