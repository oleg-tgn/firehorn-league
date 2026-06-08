export type AppLocale = "ru" | "en";

export type LocalizedString = {
  ru: string;
  en: string;
};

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
  title: LocalizedString;
  image: string;
  date: string;
  address: LocalizedString;
  links: TournamentLinks;
  teams?: Team[];
  winners?: string[];
};
