import { useState } from 'react';
import { Zap, AlertCircle, Loader2, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { generateFlashcards } from '../utils/generateCards';
import type { Flashcard } from '../types';

interface Props {
  onCardsGenerated: (name: string, description: string, cards: Flashcard[], source: string) => void;
  onGoSettings: () => void;
}

export function GenerateView({ onCardsGenerated, onGoSettings }: Props) {
  const [text, setText] = useState('');
  const [deckName, setDeckName] = useState('');
  const [numCards, setNumCards] = useState(10);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState('');
  const [error, setError] = useState('');
  const [preview, setPreview] = useState<Flashcard[]>([]);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  async function handleGenerate() {
    if (!text.trim()) {
      setError('Please paste some text first.');
      return;
    }
    setError('');
    setIsGenerating(true);
    setPreview([]);
    try {
      const cards = await generateFlashcards({
        text: text.trim(),
        numCards,
        onProgress: setProgress,
      });
      setPreview(cards);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setIsGenerating(false);
      setProgress('');
    }
  }

  function handleSave() {
    if (preview.length === 0) return;
    const name = deckName.trim() || `Deck – ${new Date().toLocaleDateString()}`;
    onCardsGenerated(name, `Generated from pasted text (${preview.length} cards)`, preview, text);
    setText('');
    setDeckName('');
    setPreview([]);
  }

  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;

  function getRecommendedCards(words: number): number {
    if (words < 300) return 5;
    if (words < 600) return 10;
    if (words < 1200) return 15;
    if (words < 2000) return 20;
    return 30;
  }

  const recommended = wordCount > 0 ? getRecommendedCards(wordCount) : null;
  const showWarning = recommended !== null && numCards < recommended;

  return (
    <div className="generate-view">
      <div className="generate-header">
        <h2>Generate Flashcards</h2>
        <p>Paste any text — lecture notes, articles, book chapters — and AI will extract the key concepts.</p>
      </div>

      <div className="generate-form">
        <div className="form-row">
          <label>Deck Name <span className="optional">(optional)</span></label>
          <input
            type="text"
            placeholder="e.g. Biology Chapter 3"
            value={deckName}
            onChange={(e) => setDeckName(e.target.value)}
            className="text-input"
          />
        </div>

        <div className="form-row">
          <label>Number of Cards</label>
          <div className="num-cards-row">
            {[5, 10, 15, 20, 30].map((n) => (
              <button
                key={n}
                className={`num-btn ${numCards === n ? 'active' : ''}`}
                onClick={() => setNumCards(n)}
              >
                {n}
              </button>
            ))}
          </div>
          {showWarning && (
            <div className="warning-msg">
              <AlertCircle size={16} />
              <span>
                {numCards} cards may miss important concepts for this text. We recommend <strong>{recommended} cards</strong>.
              </span>
            </div>
          )}
        </div>

        <div className="form-row">
          <label>
            Source Text
            {wordCount > 0 && <span className="word-count">{wordCount.toLocaleString()} words</span>}
          </label>
          <textarea
            placeholder="Paste your text here... (articles, notes, textbook passages, documentation)"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={12}
            className="text-area"
          />
        </div>

        {error && (
          <div className="error-msg">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <button
          className="generate-btn"
          onClick={handleGenerate}
          disabled={isGenerating || !text.trim()}
        >
          {isGenerating ? (
            <>
              <Loader2 size={18} className="spin" />
              {progress || 'Generating...'}
            </>
          ) : (
            <>
              <Zap size={18} />
              Generate {numCards} Flashcards
            </>
          )}
        </button>
      </div>

      {preview.length > 0 && (
        <div className="preview-section">
          <div className="preview-header">
            <div className="preview-title">
              <CheckCircle size={20} className="success-icon" />
              <h3>{preview.length} cards generated</h3>
            </div>
            <button className="save-btn" onClick={handleSave}>
              Save Deck →
            </button>
          </div>

          <div className="cards-preview">
            {preview.map((card) => (
              <div key={card.id} className={`preview-card difficulty-${card.difficulty}`}>
                <div
                  className="preview-card-header"
                  onClick={() => setExpandedCard(expandedCard === card.id ? null : card.id)}
                >
                  <div className="card-meta">
                    <span className="topic-tag">{card.topic}</span>
                    <span className={`diff-badge diff-${card.difficulty}`}>{card.difficulty}</span>
                  </div>
                  <div className="card-question">
                    <span>{card.front}</span>
                    {expandedCard === card.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                </div>
                {expandedCard === card.id && (
                  <div className="preview-card-answer">
                    {card.back}
                  </div>
                )}
              </div>
            ))}
          </div>

          <button className="save-btn save-btn-bottom" onClick={handleSave}>
            Save as New Deck
          </button>
        </div>
      )}
    </div>
  );
}