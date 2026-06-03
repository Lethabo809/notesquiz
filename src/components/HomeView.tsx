import { BookOpen, Plus, Trash2, Play, Brain } from 'lucide-react';
import type { Deck } from '../types';

interface Props {
  decks: Deck[];
  onStudy: (deck: Deck) => void;
  onDelete: (deckId: string) => void;
  onGenerate: () => void;
}

export function HomeView({ decks, onStudy, onDelete, onGenerate }: Props) {
  const totalCards = decks.reduce((s, d) => s + d.cards.length, 0);

  if (decks.length === 0) {
    return (
      <div className="home-empty">
        <div className="empty-icon"><Brain size={64} /></div>
        <h2>No quizzes yet</h2>
        <p>Generate your first quiz from any text — lecture notes, articles, textbook chapters.</p>
        <button className="cta-btn" onClick={onGenerate}>
          <Plus size={18} /> Generate Your First Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="home-view">
      <div className="stats-bar">
        <div className="stat">
          <span className="stat-val">{decks.length}</span>
          <span className="stat-label">Quizzes</span>
        </div>
        <div className="stat">
          <span className="stat-val">{totalCards}</span>
          <span className="stat-label">Cards</span>
        </div>
      </div>

      <div className="decks-grid">
        {decks.map((deck) => (
          <div key={deck.id} className="deck-card">
            <div className="deck-card-icon">
              <BookOpen size={24} />
            </div>
            <div className="deck-card-body">
              <h3>{deck.name}</h3>
              <p>{deck.description}</p>
              <div className="deck-meta">
                <span>{deck.cards.length} cards</span>
              </div>
            </div>
            <div className="deck-card-actions">
              <button className="study-btn" onClick={() => onStudy(deck)}>
                <Play size={14} /> Start Quiz
              </button>
              <button
                className="delete-btn"
                onClick={() => {
                  if (confirm(`Delete "${deck.name}"? This cannot be undone.`)) {
                    onDelete(deck.id);
                  }
                }}
                title="Delete quiz"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <button className="fab" onClick={onGenerate} title="Generate new quiz">
        <Plus size={22} />
      </button>
    </div>
  );
}