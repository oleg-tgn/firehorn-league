"use client";

import { Plus, Trash2 } from "lucide-react";
import { Control, Controller, useFieldArray } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { TournamentFormValues } from "../schema";

export function VideoFields({
  control,
}: {
  control: Control<TournamentFormValues>;
}) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "videos",
  });

  return (
    <div className="flex flex-col gap-3">
      {fields.map((item, index) => (
        <div
          key={item.id}
          className="flex flex-col gap-3 rounded-lg border border-border p-3"
        >
          <div className="flex items-start gap-2">
            <Controller
              name={`videos.${index}.title`}
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="flex-1">
                  <FieldLabel htmlFor={`f-video-${index}-title`}>
                    Title
                  </FieldLabel>
                  <Input
                    {...field}
                    id={`f-video-${index}-title`}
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
              className="mt-6 shrink-0"
              onClick={() => remove(index)}
              aria-label="Remove video"
            >
              <Trash2 />
            </Button>
          </div>

          <Controller
            name={`videos.${index}.youtubeUrl`}
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={`f-video-${index}-url`}>
                  YouTube URL
                </FieldLabel>
                <Input
                  {...field}
                  id={`f-video-${index}-url`}
                  type="url"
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

      <Button
        type="button"
        variant="outline"
        size="sm"
        className="self-start"
        onClick={() => append({ title: "", youtubeUrl: "" })}
      >
        <Plus /> Add video
      </Button>
    </div>
  );
}
