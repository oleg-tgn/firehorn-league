"use client";

import { Plus, Trash2 } from "lucide-react";
import {
  Control,
  Controller,
  useFieldArray,
  type UseFormSetValue,
} from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { PlayerPicker } from "@/features/players/player-picker";
import type { TournamentFormValues } from "../schema";

export function IndividualStandingFields({
  control,
  setValue,
}: {
  control: Control<TournamentFormValues>;
  setValue: UseFormSetValue<TournamentFormValues>;
}) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "individualStandings",
  });

  return (
    <div className="flex flex-col gap-3 pb-15">
      {fields.map((item, index) => (
        <div key={item.id} className="flex items-end gap-2">
          <PlayerPicker
            control={control}
            setValue={setValue}
            playerField={`individualStandings.${index}.player`}
            firstNameField={`individualStandings.${index}.firstName`}
            nickField={`individualStandings.${index}.nick`}
            lastNameField={`individualStandings.${index}.lastName`}
          />
          <Controller
            name={`individualStandings.${index}.place`}
            control={control}
            render={({ field, fieldState }) => (
              <Field
                data-invalid={fieldState.invalid}
                className="w-20 shrink-0"
              >
                <FieldLabel htmlFor={`f-standing-${index}-place`}>
                  Place
                </FieldLabel>
                <Input
                  id={`f-standing-${index}-place`}
                  type="number"
                  min={1}
                  name={field.name}
                  ref={field.ref}
                  value={isNaN(field.value) ? "" : field.value}
                  onChange={(e) => field.onChange(e.target.valueAsNumber)}
                  onBlur={field.onBlur}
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
            name={`individualStandings.${index}.firstName`}
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="flex-1">
                <FieldLabel htmlFor={`f-standing-${index}-firstName`}>
                  First name
                </FieldLabel>
                <Input
                  {...field}
                  id={`f-standing-${index}-firstName`}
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
            name={`individualStandings.${index}.nick`}
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="flex-1">
                <FieldLabel htmlFor={`f-standing-${index}-nick`}>
                  Nickname
                </FieldLabel>
                <Input
                  {...field}
                  id={`f-standing-${index}-nick`}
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
            name={`individualStandings.${index}.lastName`}
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="flex-1">
                <FieldLabel htmlFor={`f-standing-${index}-lastName`}>
                  Last name
                </FieldLabel>
                <Input
                  {...field}
                  id={`f-standing-${index}-lastName`}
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
            aria-label="Remove standing"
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
        onClick={() =>
          append({
            place: fields.length + 1,
            firstName: "",
            nick: "",
            lastName: "",
            player: undefined,
          })
        }
      >
        <Plus /> Add standing
      </Button>
    </div>
  );
}
