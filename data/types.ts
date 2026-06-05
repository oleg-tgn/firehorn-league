export type TournamentLinks = {
  youtubeIframe?: string;
  youtubeIframe2?: string;
  tableIframe?: string;
  photo?: string;
  video?: string;
};

export type Team = {
  name: string;
  participants: string[];
};

export type Tournament = {
  id: string;
  number: string;
  title: string;
  image: string;
  date: string;
  address: string;
  links: TournamentLinks;
  teams?: Team[];
  winners?: string[];
};
