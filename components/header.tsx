import { getAllTournaments } from "@/features/tournaments/queries";
import HeaderClient from "./header-client";

export default async function Header() {
  const tournaments = await getAllTournaments();

  return <HeaderClient tournaments={tournaments} />;
}
