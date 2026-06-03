import type { Deck } from '../types';

const STORAGE_KEY = 'ai-flashcard-engine-decks';
const API_KEY_STORAGE = 'ai-flashcard-engine-apikey';

export function loadDecks(): Deck[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveDecks(decks: Deck[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(decks));
}

export function loadApiKey(): string {
  return localStorage.getItem(API_KEY_STORAGE) ?? '';
}

export function saveApiKey(key: string): void {
  localStorage.setItem(API_KEY_STORAGE, key);
}

export function clearApiKey(): void {
  localStorage.removeItem(API_KEY_STORAGE);
}

export function getStorageSize(): string {
  let total = 0;
  for (const key in localStorage) {
    if (key.startsWith('ai-flashcard')) {
      total += (localStorage.getItem(key) ?? '').length * 2; // UTF-16
    }
  }
  if (total < 1024) return `${total} B`;
  if (total < 1024 * 1024) return `${(total / 1024).toFixed(1)} KB`;
  return `${(total / (1024 * 1024)).toFixed(1)} MB`;
}