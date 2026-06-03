import type { Flashcard, ReviewGrade } from '../types';

/**
 * SM-2 Spaced Repetition Algorithm
 * Based on the SuperMemo SM-2 algorithm by Piotr Wozniak
 * https://www.supermemo.com/en/archives1990-2015/english/ol/sm2
 */
export function applySpacedRepetition(card: Flashcard, grade: ReviewGrade): Flashcard {
  let { interval, easeFactor, repetitions } = card;

  if (grade >= 3) {
    // Correct response
    if (repetitions === 0) {
      interval = 1;
    } else if (repetitions === 1) {
      interval = 6;
    } else {
      interval = Math.round(interval * easeFactor);
    }
    repetitions += 1;
  } else {
    // Incorrect response — reset
    repetitions = 0;
    interval = 1;
  }

  // Update ease factor
  easeFactor = Math.max(
    1.3,
    easeFactor + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02))
  );

  const nextReview = new Date();
  nextReview.setDate(nextReview.getDate() + interval);

  return {
    ...card,
    interval,
    easeFactor,
    repetitions,
    nextReview: nextReview.toISOString(),
    lastReview: new Date().toISOString(),
  };
}

export function isDueForReview(card: Flashcard): boolean {
  return new Date(card.nextReview) <= new Date();
}

export function getDueCards(cards: Flashcard[]): Flashcard[] {
  return cards.filter(isDueForReview);
}

export function getNextReviewDate(card: Flashcard): string {
  const date = new Date(card.nextReview);
  const now = new Date();
  const diffDays = Math.ceil((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  
  if (diffDays <= 0) return 'Due now';
  if (diffDays === 1) return 'Tomorrow';
  if (diffDays < 7) return `In ${diffDays} days`;
  if (diffDays < 30) return `In ${Math.ceil(diffDays / 7)} weeks`;
  return `In ${Math.ceil(diffDays / 30)} months`;
}

export function createNewCard(front: string, back: string, topic: string, difficulty: 'easy' | 'medium' | 'hard'): Flashcard {
  return {
    id: crypto.randomUUID(),
    front,
    back,
    topic,
    difficulty,
    interval: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReview: new Date().toISOString(),
    lastReview: null,
    createdAt: new Date().toISOString(),
  };
}