import { connectDB } from "@/lib/mongoose";
import { TournamentModel, type Tournament } from "@/models/Tournament";

// A plain, fully-serializable tournament safe to pass from Server to Client
// Components (ObjectId -> string, Date -> ISO string).
export type TournamentDTO = Omit<Tournament, "date"> & {
  _id: string;
  slug: string;
  date?: string;
  createdAt?: string;
  updatedAt?: string;
};

// JSON round-trip converts ObjectId and every Date (date, createdAt,
// updatedAt) to plain strings in one shot.
function serialize(doc: unknown): TournamentDTO {
  return JSON.parse(JSON.stringify(doc)) as TournamentDTO;
}

export async function getAllTournaments(): Promise<TournamentDTO[]> {
  await connectDB();
  const docs = await TournamentModel.find().sort({ number: -1 }).lean();
  return docs.map(serialize);
}

// Public lookup by tournament number (the value used in the URL).
export async function getTournamentByNumber(
  number: number,
): Promise<TournamentDTO | null> {
  await connectDB();
  const doc = await TournamentModel.findOne({ number }).lean();
  return doc ? serialize(doc) : null;
}

// Admin lookup by Mongo _id (stable, used to load a tournament into the edit
// form).
export async function getTournamentById(
  id: string,
): Promise<TournamentDTO | null> {
  await connectDB();
  const doc = await TournamentModel.findById(id).lean();
  return doc ? serialize(doc) : null;
}

export async function getTournamentBySlug(
  slug: string,
): Promise<TournamentDTO | null> {
  await connectDB();
  const doc = await TournamentModel.findOne({ slug }).lean();
  return doc ? serialize(doc) : null;
}
