# NotesQuiz 📚

An AI-powered flashcard and quiz generator built for students who actually want to improve their graes.

## What it does

Paste your lecture notes, textbook chapters, or any study material — NotesQuiz uses AI to extract the key concepts and turn them into flashcards instantly. No formatting required, no templates, just paste and go.

## How it works

1. **Paste your notes** — copy anything, lecture notes, articles, textbook passages
2. **AI builds your deck** — Claude AI reads every line and pulls out the most important concepts
3. **Quiz yourself** — flip through your flashcards, rate how well you knew each one
4. **See your score** — get a real score at the end and retake the ones you got wrong

## Features

- AI-generated flashcards from any text
- Difficulty ratings per card (easy, medium, hard)
- Topic tagging per card
- Confidence grading (Still Learning / Almost / Got It)
- Score summary at the end
- Retake the quiz
- Dark and light mode
- Spaced repetition support

## Tech Stack

- **React** — UI framework
- **TypeScript** — type safety
- **Vite** — build tool and dev server
- **Anthropic Claude API** — AI flashcard generation
- **Lucide React** — icons

## Getting Started

### Prerequisites
- Node.js 18+
- An Anthropic API key

### Installation

```bash
git clone https://Lethabo809/notesquiz.git
cd notesquiz
npm install
```

### Environment Variables

Create a `.env` file in the root of the project:

```env
VITE_ANTHROPIC_API_KEY=your_api_key_here
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure
src/
├── components/
│   ├── landing.tsx       # Landing page
│   ├── HomeView.tsx      # Deck library
│   ├── StudyView.tsx     # Flashcard study mode
│   ├── SettingsView.tsx  # App settings
├── hooks/
│   └── useDecks.ts       # Deck state management
├── utils/
│   ├── generateCards.ts  # AI card generation
│   ├── spacedRepetition.ts
│   └── storage.ts        # Local storage
├── types/
│   └── index.ts          # TypeScript types

## Future Updates

- Written test mode with AI marking
- PDF upload support
- Shareable deck links
- Streak and XP system
- Public deck library

## Author

**Lethabo Sekgobela**  
BSc Computer Science — University of the Witwatersrand  
2026

## License

MIT
