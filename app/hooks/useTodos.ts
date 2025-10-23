"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import { todoApi } from "@/utils/requests/todo";
import type { CreateTodoRequest, UpdateTodoRequest } from "@/types/todo";

export function useTodos(page: number = 1) {
  return useQuery({
    queryKey: ["todos", page],
    queryFn: () => todoApi.getTodos(page),
    placeholderData: keepPreviousData,
    staleTime: 5 * 60 * 1000,
  });
}

export function useTodo(id: string | number) {
  return useQuery({
    queryKey: ["todo", id],
    queryFn: () => todoApi.getTodo(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
}

export function useCreateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (todo: CreateTodoRequest) => todoApi.createTodo(todo),
    onSuccess: (newTodo) => {
      // Add the new todo to the cache
      queryClient.setQueryData(["todos"], (oldTodos: any) => {
        return {
          ...oldTodos,
          pages: oldTodos ? [newTodo, ...oldTodos.pages?.flat()] : [newTodo],
        };
      });
    },
  });
}

export function useUpdateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (update: UpdateTodoRequest) => todoApi.updateTodo(update),
    onSuccess: (updatedTodo) => {
      // Update the todo in the todos list cache
      queryClient.setQueryData(["todos"], (oldTodos: any) => {
        return {
          ...oldTodos,
          pages: oldTodos?.pages
            ?.flat()
            ?.map((todo: any) =>
              todo.id === updatedTodo.id ? updatedTodo : todo
            ),
        };
      });

      // Update the individual todo cache
      queryClient.setQueryData(["todo", updatedTodo.id], updatedTodo);
    },
  });
}

export function useDeleteTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => todoApi.deleteTodo(id),
    onSuccess: (_, deletedId) => {
      // Remove the todo from the todos list cache
      queryClient.setQueryData(["todos"], (oldTodos: any) => {
        return {
          ...oldTodos,
          pages: oldTodos?.pages
            ?.flat()
            ?.filter((todo: any) => todo.id !== deletedId),
        };
      });

      // Remove the individual todo cache
      queryClient.removeQueries({ queryKey: ["todo", deletedId] });
    },
  });
}
