# Python Kid Academy

A kid-friendly interactive coding platform that teaches Python basics through gamified lessons, mini-games, challenge worlds, badges, and progress tracking.

## Features

- React + Tailwind front-end with responsive desktop/tablet UI
- Express back-end with SQLite progress storage
- Interactive Python playground using Skulpt
- Gamified experience with XP, coins, badges, streaks, and level progression
- AI tutor helper for friendly hints and error explanations
- Parent/Teacher analytics panel
- Dark/light theme and local save state

## Getting Started

1. Install dependencies:
   ```bash
   npm run install
   ```

2. Start the app:
   ```bash
   npm run dev
   ```

3. Open the client at `http://localhost:3003` and back-end at `http://localhost:4005`.

## Project Structure

- `client/` — React application with curriculum, editor, and gamification UI
- `server/` — Express API with SQLite progress storage and analytics

## Notes

- The platform uses local storage plus server persistence for progress and profile state.
- The Python playground runs safely in the browser with Skulpt.
