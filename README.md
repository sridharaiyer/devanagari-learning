# Devanagari Learning

A web app for learning and practicing Devanagari script and Sanskrit.

## Features

- **Varnamala** — browse the full alphabet: vowels, consonants (grouped by varga), semi-vowels, sibilants, and conjuncts
- **Practice Sheets** — printable practice sheets for each letter with guide lines and blank rows; save as PDF directly from the browser

## Tech Stack

- [Next.js 15](https://nextjs.org) (App Router, TypeScript)
- [Tailwind CSS](https://tailwindcss.com)
- [Vitest](https://vitest.dev) + [@testing-library/react](https://testing-library.com/docs/react-testing-library/intro/)

## Getting Started

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Running Tests

```bash
cd frontend
npm test
```

## Building for Production

```bash
cd frontend
npm run build
```

The app is statically exported (all practice sheet pages are pre-rendered at build time).
