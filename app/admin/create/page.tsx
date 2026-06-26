"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

// Схема валидации (номер как строка для упрощения)
const tournamentSchema = z.object({
  number: z.string().min(1, "Tournament number is required."),
  title: z.object({
    ru: z.string().min(3, "Russian title must be at least 3 characters."),
    en: z.string().optional(),
  }),
});

type TournamentFormValues = z.infer<typeof tournamentSchema>;

export default function CreateTournamentPage() {
  const form = useForm<TournamentFormValues>({
    resolver: zodResolver(tournamentSchema),
    defaultValues: {
      number: "",
      title: {
        ru: "",
        en: "",
      },
    },
  });

  function onSubmit(data: TournamentFormValues) {
    console.log(data);
  }

  return (
    <div className="container max-w-xl mx-auto py-10">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Create Tournament</CardTitle>
          <CardDescription>
            Fill in the required fields to initialize a new league tournament.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            id="create-tournament-form"
            onSubmit={form.handleSubmit(onSubmit)}
          >
            <FieldGroup>
              {/* Поле: Номер турнира */}
              <Controller
                name="number"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="tournament-number">
                      Tournament Number
                    </FieldLabel>
                    <Input
                      {...field}
                      id="tournament-number"
                      aria-invalid={fieldState.invalid}
                      placeholder="e.g. 1"
                      autoComplete="off"
                    />
                    <FieldDescription>
                      The sequential identifier for the tournament.
                    </FieldDescription>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              {/* Поле: Название (RU) */}
              <Controller
                name="title.ru"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="tournament-title-ru">
                      Title (RU)
                    </FieldLabel>
                    <Input
                      {...field}
                      id="tournament-title-ru"
                      aria-invalid={fieldState.invalid}
                      placeholder="Например: Осенний Сплит"
                      autoComplete="off"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              {/* Поле: Название (EN) */}
              <Controller
                name="title.en"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="tournament-title-en">
                      Title (EN){" "}
                    </FieldLabel>
                    <Input
                      {...field}
                      id="tournament-title-en"
                      aria-invalid={fieldState.invalid}
                      placeholder="e.g. Autumn Split"
                      autoComplete="off"
                    />
                    <FieldDescription>
                      Used to automatically generate the URL slug.
                    </FieldDescription>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter>
          <Field orientation="horizontal" className="w-full justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => form.reset()}
            >
              Reset
            </Button>
            <Button type="submit" form="create-tournament-form">
              Save Tournament
            </Button>
          </Field>
        </CardFooter>
      </Card>
    </div>
  );
}
