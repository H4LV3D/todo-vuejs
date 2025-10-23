"use client";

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
import { useCreateTodo } from "@/hooks/useTodos";
import { toast } from "sonner";
import { TodoStatus } from "~/types/todo";
import { v4 as uuidv4 } from "uuid";

interface CreateTodoDialogProps {
  children: React.ReactNode;
}

export default function CreateTodoDialog({ children }: CreateTodoDialogProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [completed, setCompleted] = useState(false);
  const createTodoMutation = useCreateTodo();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      toast.error("Please enter a todo title");
      return;
    }

    try {
      await createTodoMutation.mutateAsync({
        id: uuidv4(), // Generate a unique ID for the todo
        title: title.trim(),
        name: title.trim(),
        todo: title.trim(),
        completed,
        userId: 1, // Default user ID for demo
        status: TodoStatus.TODO,
        description: "hello",
      });

      toast.success("Todo created successfully");
      setTitle("");
      setCompleted(false);
      setOpen(false);
    } catch (error) {
      toast.error("Failed to create todo");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Create New Todo</DialogTitle>
            <DialogDescription>
              Add a new task to your todo list. Click save when you're done.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter todo title..."
                required
                aria-describedby="title-description"
              />
              <p
                id="title-description"
                className="text-xs text-muted-foreground"
              >
                Enter a descriptive title for your todo item or click generate
                for a suggestion.
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="completed"
                checked={completed}
                onCheckedChange={(checked) => setCompleted(checked as boolean)}
              />
              <Label htmlFor="completed" className="text-sm">
                Mark as completed
              </Label>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={createTodoMutation.isPending}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={createTodoMutation.isPending || !title.trim()}
            >
              {createTodoMutation.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Creating...
                </>
              ) : (
                "Create Todo"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
