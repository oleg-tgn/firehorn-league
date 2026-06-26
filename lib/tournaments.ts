import { connectDB } from "./mongoose";
import { TournamentModel, type Tournament } from "@/models/Tournament";
import slugify from "slugify";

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

// --- Writes (called from admin Server Actions, after auth + validation) ---

// Data coming from the admin form: everything in the schema, minus the
// server-managed fields (_id and timestamps).
export type TournamentInput = Tournament;

export async function createTournament(
  data: TournamentInput,
): Promise<TournamentDTO> {
  await connectDB();

  const sourceTitle = data.title?.en || data.title?.ru || "tournament";

  // Меняем const на let, чтобы переменную можно было перезаписать
  let generatedSlug = slugify(sourceTitle, {
    lower: true,
    strict: true,
    locale: "vi",
  });

  // Теперь эта проверка и перезапись отработают без ошибок TS
  const exists = await TournamentModel.findOne({ slug: generatedSlug });
  if (exists) {
    generatedSlug = `${generatedSlug}-${Date.now().toString().slice(-4)}`;
  }

  const finalData = {
    ...data,
    slug: generatedSlug,
  };

  const doc = await TournamentModel.create(finalData);
  return serialize(doc.toObject());
}

export async function updateTournament(
  id: string,
  data: Partial<TournamentInput>,
): Promise<TournamentDTO | null> {
  await connectDB();
  const doc = await TournamentModel.findByIdAndUpdate(id, data, {
    new: true, // return the updated document
    runValidators: true, // enforce the schema on updates too
  }).lean();
  return doc ? serialize(doc) : null;
}

export async function deleteTournament(id: string): Promise<boolean> {
  await connectDB();
  const res = await TournamentModel.findByIdAndDelete(id);
  return res !== null;
}
