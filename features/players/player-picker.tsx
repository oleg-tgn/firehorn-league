"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { Link2, Link2Off, Loader2, Plus } from "lucide-react";
import {
  Control,
  Controller,
  useWatch,
  type FieldPath,
  type UseFormSetValue,
} from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatPlayerName } from "@/features/tournaments/format-player-name";
import type { TournamentFormValues } from "@/features/tournaments/schema";
import { createPlayerAction, searchPlayersAction } from "./actions";
import type { PlayerDTO } from "./queries";

// Links a team/standing row to a stable Player identity. Selecting or
// creating a player pre-fills the row's firstName/nick/lastName text fields
// as a starting point — those fields stay independently editable afterward,
// since a player's recorded nick can differ tournament to tournament.
export function PlayerPicker({
  control,
  setValue,
  playerField,
  firstNameField,
  nickField,
  lastNameField,
}: {
  control: Control<TournamentFormValues>;
  setValue: UseFormSetValue<TournamentFormValues>;
  playerField: FieldPath<TournamentFormValues>;
  firstNameField: FieldPath<TournamentFormValues>;
  nickField: FieldPath<TournamentFormValues>;
  lastNameField: FieldPath<TournamentFormValues>;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PlayerDTO[]>([]);
  const [resultsQuery, setResultsQuery] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [isCreating, setIsCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const firstName = (useWatch({ control, name: firstNameField }) as string) ?? "";
  const nick = (useWatch({ control, name: nickField }) as string) ?? "";
  const lastName = (useWatch({ control, name: lastNameField }) as string) ?? "";

  function toggleOpen() {
    setOpen((wasOpen) => {
      const next = !wasOpen;
      if (next) setQuery([firstName, nick, lastName].filter(Boolean).join(" "));
      return next;
    });
  }

  useEffect(() => {
    if (!open) return;
    const handle = setTimeout(() => {
      startTransition(async () => {
        const found = await searchPlayersAction(query);
        setResults(found);
        setResultsQuery(query);
      });
    }, 250);
    return () => clearTimeout(handle);
  }, [query, open, startTransition]);

  const searched = resultsQuery === query;

  useEffect(() => {
    if (!open) return;
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  function selectPlayer(player: PlayerDTO) {
    setValue(playerField, player._id as never, { shouldDirty: true });
    setValue(firstNameField, player.firstName as never, { shouldDirty: true });
    setValue(nickField, player.nick as never, { shouldDirty: true });
    setValue(lastNameField, player.lastName as never, { shouldDirty: true });
    setOpen(false);
    setQuery("");
  }

  async function handleCreate() {
    const trimmedFirstName = firstName.trim();
    if (!trimmedFirstName) return;
    setIsCreating(true);
    setCreateError(null);
    const result = await createPlayerAction({
      firstName: trimmedFirstName,
      nick: nick.trim(),
      lastName: lastName.trim(),
    });
    setIsCreating(false);
    if (result.ok) {
      selectPlayer(result.player);
    } else {
      setCreateError(result.error);
    }
  }

  const showCreate =
    searched && !isPending && results.length === 0 && firstName.trim().length > 0;

  return (
    <Controller
      name={playerField}
      control={control}
      render={({ field }) => (
        <div ref={containerRef} className="relative shrink-0">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="mb-0.5"
            aria-label={field.value ? "Linked to player" : "Link to player"}
            onClick={toggleOpen}
          >
            {field.value ? (
              <Link2 className="text-emerald-600" />
            ) : (
              <Link2Off />
            )}
          </Button>

          {open && (
            <div className="absolute z-10 mt-1 w-56 rounded-lg border border-border bg-popover p-1.5 shadow-md">
              <Input
                autoFocus
                placeholder="Search player…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoComplete="off"
              />
              <div className="mt-1 max-h-40 overflow-auto">
                {isPending && (
                  <div className="flex items-center gap-2 px-2 py-1.5 text-sm text-muted-foreground">
                    <Loader2 className="size-3.5 animate-spin" /> Searching…
                  </div>
                )}
                {!isPending && results.length === 0 && !showCreate && (
                  <div className="px-2 py-1.5 text-sm text-muted-foreground">
                    No matches
                  </div>
                )}
                {!isPending &&
                  results.map((player) => (
                    <button
                      key={player._id}
                      type="button"
                      className="block w-full rounded px-2 py-1.5 text-left text-sm hover:bg-accent"
                      onClick={() => selectPlayer(player)}
                    >
                      {formatPlayerName(player)}
                    </button>
                  ))}
                {showCreate && (
                  <button
                    type="button"
                    disabled={isCreating}
                    className="flex w-full items-center gap-1 rounded border-t border-border px-2 py-1.5 text-left text-sm text-muted-foreground hover:bg-accent disabled:opacity-50"
                    onClick={handleCreate}
                  >
                    {isCreating ? (
                      <Loader2 className="size-3.5 animate-spin" />
                    ) : (
                      <Plus className="size-3.5" />
                    )}
                    Create &ldquo;{formatPlayerName({ firstName, nick, lastName })}
                    &rdquo;
                  </button>
                )}
                {createError && (
                  <div className="px-2 py-1.5 text-sm text-destructive">
                    {createError}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    />
  );
}
