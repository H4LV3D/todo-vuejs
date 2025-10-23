"use client";

import { useEffect, useMemo } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useTodos } from "@/hooks/useTodos";
import { useTodoStore } from "@/hooks/useTodoStore";
import { todoApi } from "~/utils/requests/todo";

import TodoItem from "./todoItem";
import TodoPagination from "./todoPagination";
import CreateTodoDialog from "./modals/createTodo";
import TodoItemSkeleton from "./todoSkeleton";

import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Plus, AlertCircle } from "lucide-react";

export default function TodoList() {
  const { searchTerm, filter, currentPage, setCurrentPage } = useTodoStore();
  const { data, isLoading, error, isPlaceholderData } = useTodos(currentPage);

  const queryClient = useQueryClient();

  const todos = data?.data || [];
  const meta = data?.meta || {};
  const itemsPerPage = meta.itemsPerPage || 10;

  // Collect all fetched todos from cache
  const allFetchedTodos = useMemo(() => {
    const queryData = queryClient
      .getQueriesData({ queryKey: ["todos"] }) // returns [[key, data], ...]
      .flatMap(([_key, data]: any) => data?.data || []);
    return queryData;
  }, [queryClient]);

  // Filter todos
  const filteredTodos = useMemo(() => {
    let filtered = [...allFetchedTodos];

    if (searchTerm) {
      filtered = filtered.filter(
        (todo) =>
          todo.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          todo.todo?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filter === "completed") {
      filtered = filtered.filter((todo) => todo.completed);
    } else if (filter === "incomplete") {
      filtered = filtered.filter((todo) => !todo.completed);
    }

    return filtered;
  }, [allFetchedTodos, searchTerm, filter]);

  // Slice the filtered list to simulate pagination
  const paginatedTodos = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredTodos.slice(start, start + itemsPerPage);
  }, [filteredTodos, currentPage, itemsPerPage]);

  const totalPages =
    !searchTerm && filter === "all"
      ? Math.ceil((meta.totalCount || 0) / itemsPerPage)
      : Math.ceil(filteredTodos.length / itemsPerPage);

  // Reset to first page if search/filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filter]);

  if (isLoading) {
    return (
      <div className="grid gap-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <TodoItemSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          Failed to load todos. Please try again later.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="text-sm text-muted-foreground ">
          Showing page {currentPage} of {totalPages} pages
        </div>
        <CreateTodoDialog>
          <Button
            size="lg"
            variant={"default"}
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Todo
          </Button>
        </CreateTodoDialog>
      </div>

      {/* Empty State or List */}
      {paginatedTodos.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          {searchTerm || filter !== "all"
            ? "No todos match your current filters."
            : "No todos found. Create your first todo!"}
        </div>
      ) : (
        <div className="space-y-3">
          {paginatedTodos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <TodoPagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}
