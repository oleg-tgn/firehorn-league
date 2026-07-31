import { connectDB } from "@/lib/mongoose";
import { PlayerModel } from "@/models/Player";

export type PlayerDTO = {
  _id: string;
  firstName: string;
  nick: string;
  lastName: string;
};

function serialize(doc: unknown): PlayerDTO {
  return JSON.parse(JSON.stringify(doc)) as PlayerDTO;
}

// Escapes regex metacharacters so free-text search input can't break the
// query or be (ab)used as an unintended regex.
function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function searchPlayers(
  query: string,
  limit = 20,
): Promise<PlayerDTO[]> {
  await connectDB();
  const trimmed = query.trim();
  if (!trimmed) {
    const docs = await PlayerModel.find().sort({ nick: 1 }).limit(limit).lean();
    return docs.map(serialize);
  }

  // Each whitespace-separated word must match somewhere (firstName, nick, or
  // lastName), but different words can match different fields — so a full
  // "First Nick Last" search still finds a player even though no single
  // field contains that whole string.
  const words = trimmed.split(/\s+/).filter(Boolean);
  const docs = await PlayerModel.find({
    $and: words.map((word) => {
      const pattern = new RegExp(escapeRegExp(word), "i");
      return { $or: [{ firstName: pattern }, { nick: pattern }, { lastName: pattern }] };
    }),
  })
    .limit(limit)
    .lean();
  return docs.map(serialize);
}

export async function getPlayerById(id: string): Promise<PlayerDTO | null> {
  await connectDB();
  const doc = await PlayerModel.findById(id).lean();
  return doc ? serialize(doc) : null;
}
