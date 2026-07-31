import { getAllTournaments } from "@/features/tournaments/queries";
import HeaderClient from "./header-client";

type Props = {
  topScrollFull?: boolean;
  topScrollHeight?: number;
  animated?: boolean;
};

export default async function Header(props: Props) {
  const tournaments = await getAllTournaments();

  return <HeaderClient tournaments={tournaments} {...props} />;
}
