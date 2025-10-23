"use client";

import { useEffect, useMemo, useState } from "react";
import {
  keepPreviousData,
  useInfiniteQuery,
  useQueryClient,
} from "@tanstack/react-query";
import TodoItem from "./_component/todoItem";
import TodoItemSkeleton from "./_component/todoSkeleton";
import { Alert, AlertDescription } from "~/components/ui/alert";
import { AlertCircle, Plus, Search, X } from "lucide-react";
import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "~/components/ui/tabs";
import TodoPagination from "./_component/todoPagination";
import { todoApi } from "~/utils/requests/todo";
import CreateTodoDialog from "./_component/modals/createTodo";

const TestTodosList = () => {
  const todosPerPage = 10;
  const todosPerFetch = 100;
  const queryClient = useQueryClient();

  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");

  const { data, fetchNextPage, isPending, error } = useInfiniteQuery({
    queryKey: ["todos"],
    // queryFn: () => todoApi.getTodos(fetchTodoPage),
    queryFn: ({ pageParam = 1 }) => todoApi.getTodos(pageParam),
    initialPageParam: 1,
    placeholderData: keepPreviousData,
    refetchOnWindowFocus: true,
    staleTime: 1 * 60 * 1000,
    maxPages: 5, // limit of 100 todos
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.length === todosPerFetch
        ? allPages?.length + 1
        : undefined;
    },
  });

  // if current page is equal to 10, fetch the next 100
  useEffect(() => {
    if (currentPage > 1 && currentPage % (todosPerFetch / todosPerPage) === 0) {
      fetchNextPage();
    }
  }, [currentPage]);

  const queryData = queryClient.getQueryData(["todos"]);

  const allTodos =
    (queryData &&
    typeof queryData === "object" &&
    "pages" in queryData &&
    Array.isArray((queryData as any).pages)
      ? (queryData as { pages: any[] }).pages.flat()
      : data?.pages.flat()) || [];

  const filteredTodos = useMemo(() => {
    return allTodos.filter((todo) => {
      const matchesSearch = todo.title
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesFilter =
        filter === "all" ||
        (filter === "completed" && todo.completed) ||
        (filter === "incomplete" && !todo.completed);
      return matchesSearch && matchesFilter;
    });
  }, [allTodos, searchTerm, filter]);

  const totalPages = Math.ceil(filteredTodos.length / todosPerPage);
  const paginatedTodos = filteredTodos.slice(
    (currentPage - 1) * todosPerPage,
    currentPage * todosPerPage
  );

  const handlePageChange = (newPage: number) => {
    const maxPagesFromFetched =
      (data?.pages?.length ?? 0) * (todosPerFetch / todosPerPage);
    if (newPage > maxPagesFromFetched) {
      fetchNextPage().then(() => setCurrentPage(newPage));
    } else {
      setCurrentPage(newPage);
    }
  };

  const filters = [
    { key: "all", label: "All Tasks" },
    { key: "completed", label: "Completed" },
    { key: "incomplete", label: "Incomplete" },
  ];

  if (isPending) {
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
    <div className="space-y-6 md:space-y-8">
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

      {/* Filters */}
      <div className="w-full space-y-4">
        <div className="flex flex-col md:flex-row gap-2 md:items-center">
          <div className="relative w-full md:w-3/5">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search todos by title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-10"
              aria-label="Search todos"
            />
            {searchTerm && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchTerm("");
                  setCurrentPage(1);
                }}
                className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>

          <div className="w-full md:w-2/5 md:justify-end flex">
            <Tabs
              value={filter}
              onValueChange={(value) => {
                setFilter(value);
                setCurrentPage(1);
              }}
              className="w-full md:w-auto"
            >
              <TabsList>
                {filters.map((f) => (
                  <TabsTrigger key={f.key} value={f.key}>
                    {f.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        </div>
      </div>

      {/* Todo List */}
      {filteredTodos.length === 0 ? (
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
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
};

export default TestTodosList;
