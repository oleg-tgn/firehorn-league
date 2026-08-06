import { connectDB } from "@/lib/mongoose";
import { RedirectVisitModel } from "@/models/RedirectVisit";

// Fire-and-forget: a logging hiccup must never break the page render.
export async function logRedirectVisit(source: string, locale: string) {
  try {
    await connectDB();
    await RedirectVisitModel.create({ source, locale });
  } catch (err) {
    console.error("Failed to log redirect visit:", err);
  }
}
