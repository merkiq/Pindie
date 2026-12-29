# Pindie

A catalogue of Unity indie games: play them right on the site and vote for the ones you like. A study project from Yandex Practicum.

![The "Popular" section](docs/screenshot.jpg)

## Features

- Game collections by category: new, popular, shooters, runners, pixel, TDS
- Game page with the game embedded
- JWT sign-in and voting
- Game slider on the home page

The interface is in Russian.

## Tech

Next.js 14, React 18, Zustand, Swiper, CSS Modules.
Backend: [Pindie-Server](https://github.com/merkiq/Pindie-Server) (Express + MongoDB).

## Run

1. Start [Pindie-Server](https://github.com/merkiq/Pindie-Server) on port 3001.
2. Then:

```bash
npm install
npm run dev
```

Open http://localhost:3000. To use another API address, set `NEXT_PUBLIC_API_URL`.
