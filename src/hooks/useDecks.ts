import { useState, useCallback } from 'react';
import type { Deck, Flashcard, ReviewGrade } from '../types';
import { loadDecks, saveDecks } from '../utils/storage';
import { applySpacedRepetition } from '../utils/spacedRepetition';

export function useDecks() {
  const [decks, setDecks] = useState<Deck[]>(() => loadDecks());

  const persist = useCallback((updated: Deck[]) => {
    setDecks(updated);
    saveDecks(updated);
  }, []);

  const createDeck = useCallback((name: string, description: string, cards: Flashcard[], sourceText?: string): Deck => {
    const deck: Deck = {
      id: crypto.randomUUID(),
      name,
      description,
      cards,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      sourceText,
    };
    persist([...decks, deck]);
    return deck;
  }, [decks, persist]);

  const updateDeck = useCallback((deckId: string, updates: Partial<Deck>) => {
    const updated = decks.map((d) =>
      d.id === deckId ? { ...d, ...updates, updatedAt: new Date().toISOString() } : d
    );
    persist(updated);
  }, [decks, persist]);

  const deleteDeck = useCallback((deckId: string) => {
    persist(decks.filter((d) => d.id !== deckId));
  }, [decks, persist]);

  const reviewCard = useCallback((deckId: string, cardId: string, grade: ReviewGrade) => {
    const updated = decks.map((d) => {
      if (d.id !== deckId) return d;
      return {
        ...d,
        updatedAt: new Date().toISOString(),
        cards: d.cards.map((c) =>
          c.id === cardId ? applySpacedRepetition(c, grade) : c
        ),
      };
    });
    persist(updated);
  }, [decks, persist]);

  const addCardsToDeck = useCallback((deckId: string, cards: Flashcard[]) => {
    const updated = decks.map((d) => {
      if (d.id !== deckId) return d;
      return {
        ...d,
        cards: [...d.cards, ...cards],
        updatedAt: new Date().toISOString(),
      };
    });
    persist(updated);
  }, [decks, persist]);

  const deleteCard = useCallback((deckId: string, cardId: string) => {
    const updated = decks.map((d) => {
      if (d.id !== deckId) return d;
      return {
        ...d,
        cards: d.cards.filter((c) => c.id !== cardId),
        updatedAt: new Date().toISOString(),
      };
    });
    persist(updated);
  }, [decks, persist]);

  return {
    decks,
    createDeck,
    updateDeck,
    deleteDeck,
    reviewCard,
    addCardsToDeck,
    deleteCard,
  };
}