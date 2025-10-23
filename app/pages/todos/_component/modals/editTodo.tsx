import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2 } from "lucide-react";
import { useUpdateTodo } from "@/hooks/useTodos";
import { toast } from "sonner";
import { TodoStatus, type Todo } from "@/types/todo";

interface EditTodoDialogProps {
  todo: Todo;
  children: React.ReactNode;
}

export default function EditTodoDialog({
  todo,
  children,
}: EditTodoDialogProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(todo.title ?? todo.name ?? todo.todo);
  const [completed, setCompleted] = useState(
    todo.completed ?? todo.status === TodoStatus.DONE
  );
  const updateTodoMutation = useUpdateTodo();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title?.trim()) {
      toast.error("Please enter a todo title");
      return;
    }

    try {
      await updateTodoMutation.mutateAsync({
        id: todo.id,
        title: title?.trim(),
        name: title?.trim(),
        completed,
        status: completed ? TodoStatus.DONE : TodoStatus.TODO,
      });

      toast.success("Todo updated successfully");
      setOpen(false);
    } catch (error) {
      toast.error("Failed to update todo");
    }
  };

  const resetForm = () => {
    setTitle(todo.title);
    setCompleted(todo.completed);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(newOpen) => {
        setOpen(newOpen);
        if (!newOpen) resetForm();
      }}
    >
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Edit Todo</DialogTitle>
            <DialogDescription>
              Make changes to your todo item. Click save when you're done.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-title">Title</Label>
              <Input
                id="edit-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter todo title..."
                required
                aria-describedby="edit-title-description"
              />
              <p
                id="edit-title-description"
                className="text-xs text-muted-foreground"
              >
                Update the title of your todo item.
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="edit-completed"
                checked={completed}
                onCheckedChange={(checked) => setCompleted(checked as boolean)}
              />
              <Label htmlFor="edit-completed" className="text-sm">
                Mark as completed
              </Label>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={updateTodoMutation.isPending}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={updateTodoMutation.isPending || !title?.trim()}
            >
              {updateTodoMutation.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Saving...
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
