"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useUpdateTodo } from "@/hooks/use-todos";
import type { Todo } from "@/lib/api";
import { editTodoSchema, type EditTodoValues } from "@/lib/schemas";

type Props = {
  todo: Todo;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function EditTodoDialog({ todo, open, onOpenChange }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit to-do</DialogTitle>
          <DialogDescription>Change the title or mark it as done.</DialogDescription>
        </DialogHeader>
        {/* Mounted only while open, so the form always starts from the current values. */}
        {open && <EditTodoForm todo={todo} onDone={() => onOpenChange(false)} />}
      </DialogContent>
    </Dialog>
  );
}

function EditTodoForm({ todo, onDone }: { todo: Todo; onDone: () => void }) {
  const updateTodo = useUpdateTodo();
  const form = useForm<EditTodoValues>({
    resolver: zodResolver(editTodoSchema),
    defaultValues: { title: todo.title, completed: todo.completed },
  });

  const onSubmit = (values: EditTodoValues) =>
    updateTodo.mutate(
      { id: todo.id, ...values },
      {
        onSuccess: () => {
          toast.success("To-do updated");
          onDone();
        },
        onError: (error) => toast.error(error.message),
      },
    );

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <FieldGroup>
        <Controller
          name="title"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="edit-title">Title</FieldLabel>
              <Input {...field} id="edit-title" autoComplete="off" aria-invalid={fieldState.invalid} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="completed"
          control={form.control}
          render={({ field }) => (
            <Field orientation="horizontal">
              <Checkbox id="edit-completed" checked={field.value} onCheckedChange={field.onChange} />
              <FieldLabel htmlFor="edit-completed" className="font-normal">
                Done
              </FieldLabel>
            </Field>
          )}
        />

        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </DialogClose>
          <Button type="submit" disabled={updateTodo.isPending}>
            {updateTodo.isPending && <Spinner />}
            Save
          </Button>
        </DialogFooter>
      </FieldGroup>
    </form>
  );
}
