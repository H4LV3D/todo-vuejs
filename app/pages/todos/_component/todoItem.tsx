"use client";

import { TodoStatus, type Todo } from "@/types/todo";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Eye, Edit, Trash2 } from "lucide-react";
import { useUpdateTodo, useDeleteTodo } from "@/hooks/useTodos";
import { toast } from "sonner";
import { Link } from "react-router";
import EditTodoDialog from "./modals/editTodo";
import DeleteTodoDialog from "./modals/deleteTodo";

interface TodoItemProps {
  todo: Todo;
}

export default function TodoItem({ todo }: TodoItemProps) {
  const updateTodoMutation = useUpdateTodo();
  const deleteTodoMutation = useDeleteTodo();

  const handleToggleComplete = async (checked: boolean) => {
    if (!todo) return;

    const promise = updateTodoMutation.mutateAsync({
      id: todo.id,
      title: todo.title || todo.name || todo.todo || "Untitled Todo",
      name: todo.title || todo.name || todo.todo || "Untitled Todo",
      completed: checked,
      status: checked ? TodoStatus.DONE : TodoStatus.TODO,
    });

    toast.promise(promise, {
      loading: "Updating Todo...",
      success: () =>
        checked ? "Todo marked as completed" : "Todo marked as incomplete",
      error: "Failed to update todo",
    });

    await promise;
  };

  const handleDelete = async () => {
    try {
      await deleteTodoMutation.mutateAsync(todo.id);
      toast.success("Todo deleted successfully");
    } catch (error) {
      toast.error("Failed to delete todo");
    }
  };

  const isTodoCompleted = todo.completed || todo.status === TodoStatus.DONE;

  return (
    <Card
      className={
        "transition-all shadow-none hover:shadow-sm " +
        (isTodoCompleted
          ? "bg-green-50/70 dark:bg-dark-100 border-0 "
          : "bg-white dark:bg-dark-150 ")
      }
    >
      <CardContent className="relative p-4">
        <div className="absolute -top-1 left-4 ">
          <Checkbox
            checked={isTodoCompleted}
            onCheckedChange={handleToggleComplete}
            disabled={updateTodoMutation.isPending}
            aria-label={`Mark todo ${todo.id} as ${
              todo.completed ? "incomplete" : "complete"
            }`}
            className="size-5 border border-neutral-600  "
          />
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex-1 min-w-0 space-y-2 pt-1.5 ">
            <div className=" pt-1 space-y-1 ">
              <h3
                className={`font-medium truncate ${
                  isTodoCompleted ? "line-through text-muted-foreground" : ""
                }`}
              >
                {todo.title ?? todo.todo ?? todo.name ?? "Untitled Todo"}
              </h3>
              <p className="text-xs text-muted-foreground line-clamp-1 ">
                ID: {todo.id}
              </p>
            </div>

            <Badge
              variant={isTodoCompleted ? "default" : "secondary"}
              className="text-xs inline-block "
            >
              {isTodoCompleted ? "Completed" : "Pending"}
            </Badge>
          </div>

          <div className="flex items-center ">
            <Button variant="ghost" size="lg" asChild>
              <Link
                to={`/todos/${todo.id}`}
                aria-label={`View details for todo ${todo.id}`}
              >
                <Eye className="h-6 w-6" />
              </Link>
            </Button>

            <EditTodoDialog todo={todo}>
              <Button
                variant="ghost"
                size="lg"
                aria-label={`Edit todo ${todo.id}`}
              >
                <Edit className="h-6 w-6" />
              </Button>
            </EditTodoDialog>

            <DeleteTodoDialog onConfirm={handleDelete}>
              <Button
                variant="ghost"
                size="lg"
                disabled={deleteTodoMutation.isPending}
                aria-label={`Delete todo ${todo.id}`}
              >
                <Trash2 className="h-6 w-6" />
              </Button>
            </DeleteTodoDialog>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
