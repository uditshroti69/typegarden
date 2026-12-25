# Type Garden

Type, and a garden grows from your letters. Space cuts the stems, backspace withers them.

**Live:** https://typegarden-umber.vercel.app

## Features

- Typing grows plants on a canvas, letter by letter
- Space cuts stems, backspace withers them
- Responsive layout with a smartphone-friendly view
- Runs fully in the browser, no account needed

## Tech stack

- Next.js 14 (App Router)
- React 18 + TypeScript
- Tailwind CSS

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Project structure

```text
app/            Layout, page and global styles
components/     React components (AppShell boots the app)
lib/            App markup and client logic
public/         Static assets (favicon)
```

## Deploy

Hosted on Vercel, connected to this GitHub repository. Every push to `main` deploys automatically.

Made by [Udit Shroti](https://uditshroti.in).
