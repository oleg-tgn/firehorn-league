"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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
import { IndividualStandingFields } from "./fields/individual-standing-fields";
import { PhotoFields } from "./fields/photo-fields";
import { SponsorFields } from "./fields/sponsor-fields";
import { TeamFields } from "./fields/team-fields";
import { VideoFields } from "./fields/video-fields";
import { tournamentSchema, TournamentFormValues } from "./schema";

export type TournamentSubmitResult =
  | { ok: true }
  | { ok: false; error?: string };

const textareaClassName =
  "w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1.5 text-sm transition-colors outline-none resize-y placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30";

const selectClassName =
  "h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30";

export function TournamentForm({
  title,
  description,
  defaultValues,
  onSubmit,
  submitLabel = "Save Tournament",
}: {
  title: string;
  description: string;
  defaultValues: TournamentFormValues;
  onSubmit: (data: TournamentFormValues) => Promise<TournamentSubmitResult>;
  submitLabel?: string;
}) {
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<TournamentFormValues>({
    resolver: zodResolver(tournamentSchema),
    defaultValues,
  });

  const format = form.watch("format");

  async function handleSubmit(data: TournamentFormValues) {
    setServerError(null);
    setSubmitting(true);
    const result = await onSubmit(data);
    setSubmitting(false);
    if (!result.ok) {
      setServerError(result.error ?? "Something went wrong.");
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <form id="tournament-form" onSubmit={form.handleSubmit(handleSubmit)}>
          <Accordion type="multiple" defaultValue={["basic-info"]}>
            {/* ── Basic Info ─────────────────────────────────────────── */}
            <AccordionItem value="basic-info">
              <AccordionTrigger>Basic Info</AccordionTrigger>
              <AccordionContent>
                <FieldGroup>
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
                          onChange={(e) =>
                            field.onChange(e.target.valueAsNumber)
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

                  <Controller
                    name="format"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="f-format">Format</FieldLabel>
                        <select
                          {...field}
                          id="f-format"
                          aria-invalid={fieldState.invalid}
                          className={selectClassName}
                        >
                          <option value="team">Team</option>
                          <option value="individual">Individual</option>
                        </select>
                        <FieldDescription>
                          Team tournaments track rosters under Teams; individual
                          tournaments track a ranked list under Individual
                          standings.
                        </FieldDescription>
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                </FieldGroup>
              </AccordionContent>
            </AccordionItem>

            {/* ── Venue ──────────────────────────────────────────────── */}
            <AccordionItem value="venue">
              <AccordionTrigger>Venue</AccordionTrigger>
              <AccordionContent>
                <FieldGroup>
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
                </FieldGroup>
              </AccordionContent>
            </AccordionItem>

            {/* ── Media ──────────────────────────────────────────────── */}
            <AccordionItem value="media">
              <AccordionTrigger>Media</AccordionTrigger>
              <AccordionContent>
                <FieldGroup>
                  <Controller
                    name="banner.desktop"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="f-banner-desktop">
                          Banner (desktop)
                        </FieldLabel>
                        <Input
                          {...field}
                          id="f-banner-desktop"
                          aria-invalid={fieldState.invalid}
                          autoComplete="off"
                        />
                        <FieldDescription>
                          Cloudinary public ID.
                        </FieldDescription>
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />

                  <Controller
                    name="banner.mobile"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="f-banner-mobile">
                          Banner (mobile)
                        </FieldLabel>
                        <Input
                          {...field}
                          id="f-banner-mobile"
                          aria-invalid={fieldState.invalid}
                          autoComplete="off"
                        />
                        <FieldDescription>
                          Cloudinary public ID.
                        </FieldDescription>
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />

                  <Controller
                    name="vkPhotoUrl"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="f-vk-photo">
                          VK photo album URL
                        </FieldLabel>
                        <Input
                          {...field}
                          id="f-vk-photo"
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

                  <Controller
                    name="googlePhotoUrl"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="f-google-photo">
                          Google Photos album URL
                        </FieldLabel>
                        <Input
                          {...field}
                          id="f-google-photo"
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

                  <Field>
                    <FieldLabel>Highlight photos</FieldLabel>
                    <PhotoFields control={form.control} />
                  </Field>
                </FieldGroup>
              </AccordionContent>
            </AccordionItem>

            {/* ── Bracket ────────────────────────────────────────────── */}
            <AccordionItem value="bracket">
              <AccordionTrigger>Bracket</AccordionTrigger>
              <AccordionContent>
                <FieldGroup>
                  <Controller
                    name="bracket.format"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="f-bracket-format">
                          Format
                        </FieldLabel>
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
                          className={textareaClassName}
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                </FieldGroup>
              </AccordionContent>
            </AccordionItem>

            {/* ── Teams ──────────────────────────────────────────────── */}
            <AccordionItem value="teams">
              <AccordionTrigger>
                Teams
                {format !== "team" && (
                  <span className="ml-2 font-normal text-muted-foreground">
                    (not used for individual format)
                  </span>
                )}
              </AccordionTrigger>
              <AccordionContent>
                <FieldGroup>
                  <Field>
                    <FieldDescription>
                      Teams with their final place and roster.
                    </FieldDescription>
                    <TeamFields control={form.control} />
                  </Field>
                </FieldGroup>
              </AccordionContent>
            </AccordionItem>

            {/* ── Individual standings ──────────────────────────────── */}
            <AccordionItem value="individual-standings">
              <AccordionTrigger>
                Individual standings
                {format !== "individual" && (
                  <span className="ml-2 font-normal text-muted-foreground">
                    (not used for team format)
                  </span>
                )}
              </AccordionTrigger>
              <AccordionContent>
                <FieldGroup>
                  <Field>
                    <FieldDescription>
                      Ranked list of players (podium and beyond).
                    </FieldDescription>
                    <IndividualStandingFields control={form.control} />
                  </Field>
                </FieldGroup>
              </AccordionContent>
            </AccordionItem>

            {/* ── Videos ─────────────────────────────────────────────── */}
            <AccordionItem value="videos">
              <AccordionTrigger>Videos</AccordionTrigger>
              <AccordionContent>
                <VideoFields control={form.control} />
              </AccordionContent>
            </AccordionItem>

            {/* ── Sponsors ───────────────────────────────────────────── */}
            <AccordionItem value="sponsors">
              <AccordionTrigger>Sponsors</AccordionTrigger>
              <AccordionContent>
                <SponsorFields control={form.control} />
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </form>
        {serverError && (
          <p className="mt-4 text-sm text-destructive" role="alert">
            {serverError}
          </p>
        )}
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal" className="w-full justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => form.reset()}
            disabled={submitting}
          >
            Reset
          </Button>
          <Button type="submit" form="tournament-form" disabled={submitting}>
            {submitting ? "Saving…" : submitLabel}
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
