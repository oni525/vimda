# Vim Golf Dojo

A web-based game for practicing and learning Vim motions, inspired by Vim Genius. It features a flashcard-style interface where you have a "Target State" and an "Editor" to achieve the goal using Vim keystrokes.

## Prerequisites

- Node.js (version 18 or higher recommended)
- npm (usually comes with Node.js)

## Getting Started

Follow these steps to run the application locally:

1. **Install dependencies:**
   Navigate to the project directory and run:
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   Once the server starts, it will provide a local URL (typically `http://localhost:5173`). Open this URL in your web browser to play the game.

### Using Docker (Recommended)

If you have Docker and Docker Compose installed, you can run the application without installing Node.js locally:

1. **Install dependencies (first time or when adding new packages):**
   ```bash
   docker-compose run --rm app npm install
   ```

2. **Start the application:**
   ```bash
   docker-compose up
   ```

3. **Open in browser:**
   Access the game at `http://localhost:5173`.

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- CodeMirror (with Vim bindings)

## Resetting Game Progress (For Testing)

The game's progress (unlocked levels and best scores) is saved in your browser's `localStorage`. If you want to reset the game to its initial state to test the new user experience (first play), follow these steps:

1. Open the application in your browser.
2. Open the **Developer Tools** (Right-click -> Inspect, or press `F12` / `Cmd + Option + I`).
3. Navigate to the **Console** tab.
4. Paste the following command and press Enter:

   ```javascript
   localStorage.clear();
   location.reload();
   ```

This will clear all saved data and automatically refresh the page to start from Level 1 with the intro dialogue.
