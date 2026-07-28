"use client";

import { Plus, Trash2 } from "lucide-react";
import { Control, Controller, useFieldArray } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { TournamentFormValues } from "../schema";
import { CloudinaryImageField } from "./cloudinary-image-field";

const MAX_PHOTOS = 16;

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
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {fields.map((item, index) => (
          <div
            key={item.id}
            className="flex flex-col gap-3 rounded-lg border border-border p-3"
          >
            <div className="flex items-start gap-2">
              <Controller
                name={`photos.${index}.url`}
                control={control}
                render={({ field }) => (
                  <CloudinaryImageField
                    label="Photo"
                    value={field.value}
                    onChange={field.onChange}
                    folder="firehorn-league/photos"
                  />
                )}
              />
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="mt-6 shrink-0"
                onClick={() => remove(index)}
                aria-label="Remove photo"
              >
                <Trash2 />
              </Button>
            </div>

            <Controller
              name={`photos.${index}.caption`}
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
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
          </div>
        ))}
      </div>

      <Button
        type="button"
        variant="outline"
        size="sm"
        className="self-start"
        disabled={fields.length >= MAX_PHOTOS}
        onClick={() => append({ url: "", caption: "" })}
      >
        <Plus /> Add photo
        {fields.length >= MAX_PHOTOS && " (max 16 — keep it a highlight reel)"}
      </Button>
    </div>
  );
}
