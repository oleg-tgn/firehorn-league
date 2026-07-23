"use client";

import { Plus, Trash2 } from "lucide-react";
import { Control, Controller, useFieldArray } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { TournamentFormValues } from "../schema";

export function SponsorFields({
  control,
}: {
  control: Control<TournamentFormValues>;
}) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "sponsors",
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
              name={`sponsors.${index}.name`}
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="flex-1">
                  <FieldLabel htmlFor={`f-sponsor-${index}-name`}>
                    Name
                  </FieldLabel>
                  <Input
                    {...field}
                    id={`f-sponsor-${index}-name`}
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
              aria-label="Remove sponsor"
            >
              <Trash2 />
            </Button>
          </div>

          <div className="flex items-start gap-2">
            <Controller
              name={`sponsors.${index}.logo`}
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="flex-1">
                  <FieldLabel htmlFor={`f-sponsor-${index}-logo`}>
                    Logo (Cloudinary public ID)
                  </FieldLabel>
                  <Input
                    {...field}
                    id={`f-sponsor-${index}-logo`}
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
              name={`sponsors.${index}.url`}
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="flex-1">
                  <FieldLabel htmlFor={`f-sponsor-${index}-url`}>
                    URL
                  </FieldLabel>
                  <Input
                    {...field}
                    id={`f-sponsor-${index}-url`}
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
        </div>
      ))}

      <Button
        type="button"
        variant="outline"
        size="sm"
        className="self-start"
        onClick={() => append({ name: "", logo: "", url: "" })}
      >
        <Plus /> Add sponsor
      </Button>
    </div>
  );
}
