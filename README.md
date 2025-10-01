# Quiz App (React + Vite)

A simple, minimal quiz application built with React, TypeScript, Vite and Tailwind CSS. It was created while following a course and demonstrates basic quiz mechanics: showing shuffled answers, a per-question timer, visual correct/incorrect feedback, and a completion score screen.


## Features

- Multiple-choice questions (answers are shuffled when displayed)
- Per-question countdown timer
- Visual feedback (green/red) when an answer is chosen
- Completion screen that shows how many questions were answered and how many were correct
- Minimal Tailwind-based styling

## Getting started

Requirements

- Node.js 18+ (recommended)
- npm (or yarn/pnpm)

Install

```bash
npm install
```

Run development server

```bash
npm run dev
```

Build for production

```bash
npm run build
```

Preview production build

```bash
npm run preview
```

Lint

```bash
npm run lint
```


## Project structure

- `src/` - source code
  - `components/` - React components (Header, Quiz, Timer)
  - `assets/` - images used in the UI
  - `questions.ts` - the quiz questions and the canonical correct option (first answer)


## How scoring works

The canonical correct option for each question is the first element in that question's `answers` array (index 0). The app compares the user's submitted answer for question `i` against `QUESTIONS[i].answers[0]` to compute the final correct count.


## Customization

- To change the per-question timeout, edit the `TIMEOUT_SECONDS` value in `src/components/Quiz.tsx` (or can expose it as a prop if you prefer).
- Add/remove questions from `src/questions.ts`. Keep the correct answer as the first element of the `answers` array for each question.
