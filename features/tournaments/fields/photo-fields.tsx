"use client";

import { Plus, Trash2 } from "lucide-react";
import { Control, Controller, useFieldArray } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { TournamentFormValues } from "../schema";

export function PhotoFields({
  control,
}: {
  control: Control<TournamentFormValues>;
}) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "photos",
  });

  return (
    <div className="flex flex-col gap-3">
      {fields.map((item, index) => (
        <div key={item.id} className="flex items-end gap-2">
          <Controller
            name={`photos.${index}.publicId`}
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="flex-1">
                <FieldLabel htmlFor={`f-photo-${index}-id`}>
                  Cloudinary public ID
                </FieldLabel>
                <Input
                  {...field}
                  id={`f-photo-${index}-id`}
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name={`photos.${index}.caption`}
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="flex-1">
                <FieldLabel htmlFor={`f-photo-${index}-caption`}>
                  Caption
                </FieldLabel>
                <Input
                  {...field}
                  id={`f-photo-${index}-caption`}
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="mb-0.5 shrink-0"
            onClick={() => remove(index)}
            aria-label="Remove photo"
          >
            <Trash2 />
          </Button>
        </div>
      ))}

      <Button
        type="button"
        variant="outline"
        size="sm"
        className="self-start"
        onClick={() => append({ publicId: "", caption: "" })}
      >
        <Plus /> Add photo
      </Button>
    </div>
  );
}
