export interface Flashcard {
  id: string;
  front: string;
  back: string;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  interval: number;
  easeFactor: number;
  repetitions: number;
  nextReview: string;
  lastReview: string | null;
  createdAt: string;
}

export type ReviewGrade = 0 | 1 | 2 | 3 | 4 | 5;

export interface Deck {
  id: string;
  name: string;
  description: string;
  cards: Flashcard[];
  createdAt: string;
  updatedAt: string;
  sourceText?: string;
}

export interface StudySession {
  deckId: string;
  startedAt: string;
  cardsStudied: number;
  cardsCorrect: number;
}

export type AppView = 'landing' | 'home' | 'generate' | 'study' | 'browse' | 'settings';