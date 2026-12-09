"use client";

import { PencilIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { EditTodoDialog } from "@/components/edit-todo-dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useDeleteTodo, useUpdateTodo } from "@/hooks/use-todos";
import type { Todo } from "@/lib/api";
import { cn } from "@/lib/utils";

export function TodoItem({ todo }: { todo: Todo }) {
  const [editing, setEditing] = useState(false);
  const updateTodo = useUpdateTodo();
  const deleteTodo = useDeleteTodo();

  // While the request is in flight, show the new state right away.
  const completed = updateTodo.isPending ? updateTodo.variables.completed : todo.completed;

  const toggle = (checked: boolean) =>
    updateTodo.mutate(
      { id: todo.id, title: todo.title, completed: checked },
      { onError: (error) => toast.error(error.message) },
    );

  const remove = () =>
    deleteTodo.mutate(todo.id, {
      onSuccess: () => toast.success("To-do deleted"),
      onError: (error) => toast.error(error.message),
    });

  const checkboxId = `todo-${todo.id}`;

  return (
    <li className={cn("flex items-center gap-3 px-4 py-3", deleteTodo.isPending && "opacity-50")}>
      <Checkbox id={checkboxId} checked={completed} onCheckedChange={(c) => toggle(c === true)} />
      <label
        htmlFor={checkboxId}
        className={cn("flex-1 text-sm break-words", completed && "text-muted-foreground line-through")}
      >
        {todo.title}
      </label>

      <Button variant="ghost" size="icon-sm" aria-label="Edit" onClick={() => setEditing(true)}>
        <PencilIcon />
      </Button>
      <EditTodoDialog todo={todo} open={editing} onOpenChange={setEditing} />

      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="ghost" size="icon-sm" aria-label="Delete" disabled={deleteTodo.isPending}>
            <Trash2Icon />
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this to-do?</AlertDialogTitle>
            <AlertDialogDescription>&ldquo;{todo.title}&rdquo; will be removed for good.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={remove}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </li>
  );
}
