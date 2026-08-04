# Fire Horn League

**Fire Horn League** — an amateur _League of Legends_ tournament community co-founded by [Oleg Stelmakh](https://github.com/oleg-tgn) and Andrey Sorokin.

This is the league's website: a public, bilingual (RU/EN) tournament archive plus an admin panel used to run it. Designed and built by Oleg Stelmakh.

🔗 [firehornleague.com](https://firehornleague.com)

### Sections

- **Home** — a video hero and the list of tournaments, newest first.
- **Tournament page** — one tournament in full: teams and rosters (or individual standings), bracket, match videos, sponsors, and a photo gallery, with links out to the full VK/Google Photos albums.
- **Players** — a searchable, sortable, paginated table of every player, with gold/silver/bronze counts and a per-player history of tournaments played.
- **About** — the story behind the league's name and its founders.
- **Admin** — a login-protected panel where we can create and edit tournaments, teams, and rosters from a single form per tournament.

## Tech stack

| Layer              | Technology                                                              |
| ------------------ | ----------------------------------------------------------------------- |
| Framework          | [Next.js](https://nextjs.org/) 16 (App Router, React Server Components) |
| Language           | TypeScript                                                              |
| UI                 | React 19, Tailwind CSS 4, shadcn/ui, Radix UI, Lucide icons             |
| i18n               | next-intl                                                               |
| Data               | MongoDB Atlas via Mongoose                                              |
| Media              | Cloudinary (signed direct uploads)                                      |
| Forms & validation | react-hook-form + Zod                                                   |
| Auth & sessions    | iron-session, bcryptjs, Upstash Redis rate limiting                     |
| Tables             | TanStack React Table                                                    |
| Hosting            | Vercel                                                                  |
