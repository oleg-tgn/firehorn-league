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

function PlayerFields({
  control,
  setValue,
  teamIndex,
}: {
  control: Control<TournamentFormValues>;
  setValue: UseFormSetValue<TournamentFormValues>;
  teamIndex: number;
}) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: `teams.${teamIndex}.players`,
  });

  return (
    <div className="flex flex-col gap-2 border-l border-border pl-4">
      {fields.map((item, playerIndex) => (
        <div key={item.id} className="flex items-end gap-2">
          <PlayerPicker
            control={control}
            setValue={setValue}
            playerField={`teams.${teamIndex}.players.${playerIndex}.player`}
            firstNameField={`teams.${teamIndex}.players.${playerIndex}.firstName`}
            nickField={`teams.${teamIndex}.players.${playerIndex}.nick`}
            lastNameField={`teams.${teamIndex}.players.${playerIndex}.lastName`}
          />
          <Controller
            name={`teams.${teamIndex}.players.${playerIndex}.firstName`}
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="flex-1">
                <FieldLabel
                  htmlFor={`f-team-${teamIndex}-player-${playerIndex}-firstName`}
                >
                  First name
                </FieldLabel>
                <Input
                  {...field}
                  id={`f-team-${teamIndex}-player-${playerIndex}-firstName`}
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
            name={`teams.${teamIndex}.players.${playerIndex}.nick`}
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="flex-1">
                <FieldLabel
                  htmlFor={`f-team-${teamIndex}-player-${playerIndex}-nick`}
                >
                  Nickname
                </FieldLabel>
                <Input
                  {...field}
                  id={`f-team-${teamIndex}-player-${playerIndex}-nick`}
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
            name={`teams.${teamIndex}.players.${playerIndex}.lastName`}
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className="flex-1">
                <FieldLabel
                  htmlFor={`f-team-${teamIndex}-player-${playerIndex}-lastName`}
                >
                  Last name
                </FieldLabel>
                <Input
                  {...field}
                  id={`f-team-${teamIndex}-player-${playerIndex}-lastName`}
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
            onClick={() => remove(playerIndex)}
            aria-label="Remove player"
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
          append({ firstName: "", nick: "", lastName: "", player: undefined })
        }
      >
        <Plus /> Add player
      </Button>
    </div>
  );
}

export function TeamFields({
  control,
  setValue,
}: {
  control: Control<TournamentFormValues>;
  setValue: UseFormSetValue<TournamentFormValues>;
}) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "teams",
  });

  return (
    <div className="flex flex-col gap-3">
      {fields.map((item, teamIndex) => (
        <div
          key={item.id}
          className="flex flex-col gap-3 rounded-lg border border-border p-3"
        >
          <div className="flex items-start gap-2">
            <Controller
              name={`teams.${teamIndex}.name`}
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="flex-1">
                  <FieldLabel htmlFor={`f-team-${teamIndex}-name`}>
                    Team name
                  </FieldLabel>
                  <Input
                    {...field}
                    id={`f-team-${teamIndex}-name`}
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
              name={`teams.${teamIndex}.place`}
              control={control}
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  className="w-24 shrink-0"
                >
                  <FieldLabel htmlFor={`f-team-${teamIndex}-place`}>
                    Place
                  </FieldLabel>
                  <Input
                    id={`f-team-${teamIndex}-place`}
                    type="number"
                    min={1}
                    name={field.name}
                    ref={field.ref}
                    value={field.value ?? ""}
                    onChange={(e) =>
                      field.onChange(
                        e.target.value === ""
                          ? undefined
                          : e.target.valueAsNumber,
                      )
                    }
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
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="mt-6 shrink-0"
              onClick={() => remove(teamIndex)}
              aria-label="Remove team"
            >
              <Trash2 />
            </Button>
          </div>

          <PlayerFields
            control={control}
            setValue={setValue}
            teamIndex={teamIndex}
          />
        </div>
      ))}

      <Button
        type="button"
        variant="outline"
        size="sm"
        className="self-start"
        onClick={() => append({ name: "", players: [] })}
      >
        <Plus /> Add team
      </Button>
    </div>
  );
}
