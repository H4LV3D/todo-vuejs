"use client";

import { useTodo, useUpdateTodo, useDeleteTodo } from "@/hooks/useTodos";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, AlertCircle, Edit, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useNavigate, useParams } from "react-router";
import EditTodoDialog from "./modals/editTodo";
import DeleteTodoDialog from "./modals/deleteTodo";
import { Body3 } from "~/components/ui/typography";
import { TodoStatus } from "~/types/todo";

export default function TodoDetail() {
  let params = useParams();

  const navigate = useNavigate();
  const { data: todo, isLoading, error } = useTodo(params?.todoId as string);
  const updateTodoMutation = useUpdateTodo();
  const deleteTodoMutation = useDeleteTodo();

  const handleToggleComplete = async () => {
    if (!todo) return;

    const promise = updateTodoMutation.mutateAsync({
      id: todo.id,
      completed: !isTodoCompleted,
      status: !isTodoCompleted ? TodoStatus.DONE : TodoStatus.TODO,
    });

    toast.promise(promise, {
      loading: !isTodoCompleted ? "Updating Todo..." : "Todo Updated...",
      success: () =>
        !isTodoCompleted
          ? "Todo marked as completed"
          : "Todo marked as incomplete",
      error: "Failed to update todo",
    });

    await promise;
  };

  const handleDelete = async () => {
    if (!todo) return;

    try {
      await deleteTodoMutation.mutateAsync(todo.id);
      toast.success("Todo deleted successfully");
      navigate("/");
    } catch (error) {
      toast.error("Failed to delete todo");
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-6 w-6 animate-spin" />
        <span className="ml-2">Loading todo details...</span>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          Failed to load todo details. Please try again later.
        </AlertDescription>
      </Alert>
    );
  }

  if (!todo) {
    return (
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>Todo not found.</AlertDescription>
      </Alert>
    );
  }

  const isTodoCompleted = todo.completed || todo.status === TodoStatus.DONE;

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold leading-tight">
              {todo.title ?? todo.name ?? todo.todo}
            </h2>
            <Body3 className="text-xs text-neutral-600">{todo.id}</Body3>
          </div>
          <Badge variant={isTodoCompleted ? "default" : "secondary"}>
            {isTodoCompleted ? "Completed" : "Pending"}
          </Badge>
        </div>

        <div className="">
          <Body3 className="text-sm text-neutral-700">
            {todo?.description ?? "No description provided."}
          </Body3>
        </div>
      </div>

      <Separator />

      <div className="flex flex-wrap gap-2">
        <Button
          onClick={handleToggleComplete}
          disabled={updateTodoMutation.isPending}
          variant={isTodoCompleted ? "outline" : "default"}
        >
          {updateTodoMutation.isPending ? (
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
          ) : null}
          Mark as {isTodoCompleted ? "Incomplete" : "Complete"}
        </Button>

        <EditTodoDialog todo={todo}>
          <Button variant="outline" className="flex items-center gap-2">
            <Edit className="h-4 w-4" />
            Edit Todo
          </Button>
        </EditTodoDialog>

        <DeleteTodoDialog onConfirm={handleDelete}>
          <Button
            variant="destructive"
            disabled={deleteTodoMutation.isPending}
            className="flex items-center gap-2"
          >
            {deleteTodoMutation.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Trash2 className="h-4 w-4" />
            )}
            Delete Todo
          </Button>
        </DeleteTodoDialog>
      </div>
    </div>
  );
}
