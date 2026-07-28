// Renders a player as: firstName "nick" lastName (nick omitted when empty).
export function formatPlayerName(player: {
  firstName: string;
  nick?: string;
  lastName?: string;
}): string {
  const parts = [player.firstName];
  if (player.nick) parts.push(`"${player.nick}"`);
  if (player.lastName) parts.push(player.lastName);
  return parts.join(" ");
}
