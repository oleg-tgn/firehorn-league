"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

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
import { Separator } from "@/components/ui/separator";
import { tournamentSchema, TournamentFormValues } from "./schema";

export default function CreateTournamentPage() {
  const form = useForm<TournamentFormValues>({
    resolver: zodResolver(tournamentSchema),
    defaultValues: {
      number: NaN,
      title: { ru: "", en: "" },
      date: "",
      venue: {
        name: { ru: "", en: "" },
        address: { ru: "", en: "" },
        mapsUrl: "",
      },
      bracket: {
        format: "",
        finalScore: "",
        notes: "",
        challongeId: "",
      },
      individualStandings: "",
    },
  });

  async function onSubmit(data: TournamentFormValues) {
    const res = await fetch("/api/tournaments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok) {
      console.error("Failed to create tournament:", json);
    } else {
      console.log("Created tournament:", json.id);
    }
  }

  return (
    <div className="container max-w-xl mx-auto py-10">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Create Tournament</CardTitle>
          <CardDescription>
            Fill in the fields to initialize a new league tournament.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            id="create-tournament-form"
            onSubmit={form.handleSubmit(onSubmit)}
          >
            <FieldGroup>
              {/* ── Basic Info ─────────────────────────────────────────── */}
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Basic Info
              </h3>

              <Controller
                name="number"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="f-number">Number</FieldLabel>
                    <Input
                      id="f-number"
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
                name="title.ru"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="f-title-ru">Title (RU)</FieldLabel>
                    <Input
                      {...field}
                      id="f-title-ru"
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
                name="title.en"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="f-title-en">Title (EN)</FieldLabel>
                    <Input
                      {...field}
                      id="f-title-en"
                      aria-invalid={fieldState.invalid}
                      autoComplete="off"
                    />
                    <FieldDescription>
                      Used to auto-generate the URL slug.
                    </FieldDescription>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="date"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="f-date">Date</FieldLabel>
                    <Input
                      {...field}
                      id="f-date"
                      type="date"
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Separator />

              {/* ── Venue ──────────────────────────────────────────────── */}
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Venue
              </h3>

              <Controller
                name="venue.name.ru"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="f-venue-name-ru">
                      Venue Name (RU)
                    </FieldLabel>
                    <Input
                      {...field}
                      id="f-venue-name-ru"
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
                name="venue.name.en"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="f-venue-name-en">
                      Venue Name (EN)
                    </FieldLabel>
                    <Input
                      {...field}
                      id="f-venue-name-en"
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
                name="venue.address.ru"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="f-venue-addr-ru">
                      Address (RU)
                    </FieldLabel>
                    <Input
                      {...field}
                      id="f-venue-addr-ru"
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
                name="venue.address.en"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="f-venue-addr-en">
                      Address (EN)
                    </FieldLabel>
                    <Input
                      {...field}
                      id="f-venue-addr-en"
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
                name="venue.mapsUrl"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="f-venue-maps">Maps URL</FieldLabel>
                    <Input
                      {...field}
                      id="f-venue-maps"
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

              <Separator />

              {/* ── Bracket ────────────────────────────────────────────── */}
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Bracket
              </h3>

              <Controller
                name="bracket.format"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="f-bracket-format">Format</FieldLabel>
                    <Input
                      {...field}
                      id="f-bracket-format"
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
                name="bracket.finalScore"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="f-bracket-score">
                      Final Score
                    </FieldLabel>
                    <Input
                      {...field}
                      id="f-bracket-score"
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
                name="bracket.challongeId"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="f-bracket-challonge">
                      Challonge ID
                    </FieldLabel>
                    <Input
                      {...field}
                      id="f-bracket-challonge"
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
                name="bracket.notes"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="f-bracket-notes">Notes</FieldLabel>
                    <textarea
                      {...field}
                      id="f-bracket-notes"
                      rows={3}
                      aria-invalid={fieldState.invalid}
                      autoComplete="off"
                      className="w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1.5 text-sm transition-colors outline-none resize-y placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Separator />

              {/* ── Individual standings ──────────────────────────────── */}
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Individual standings
              </h3>

              <Controller
                name="individualStandings"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="f-individual-standings">
                      Individual standings / Podium
                    </FieldLabel>
                    <textarea
                      {...field}
                      id="f-individual-standings"
                      rows={4}
                      aria-invalid={fieldState.invalid}
                      autoComplete="off"
                      className="w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1.5 text-sm transition-colors outline-none resize-y placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30"
                    />
                    <FieldDescription>
                      One winner per line. Saved as an ordered list.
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
