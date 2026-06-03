import { useState } from 'react';
import { RotateCcw, ChevronLeft, Trophy, ChevronRight, RefreshCw, X } from 'lucide-react';
import type { Deck, Flashcard, ReviewGrade } from '../types';

interface Props {
  deck: Deck;
  onReview: (cardId: string, grade: ReviewGrade) => void;
  onBack: () => void;
}

const GRADE_LABELS: { grade: ReviewGrade; label: string; className: string }[] = [
  { grade: 1, label: 'Still Learning', className: 'still-learning' },
  { grade: 3, label: 'Almost', className: 'almost' },
  { grade: 5, label: 'Got It', className: 'got-it' },
];

export function StudyView({ deck, onReview, onBack }: Props) {
  const [quizCards, setQuizCards] = useState<Flashcard[]>(deck.cards);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [correct, setCorrect] = useState<Flashcard[]>([]);
  const [wrong, setWrong] = useState<Flashcard[]>([]);
  const [done, setDone] = useState(false);

  const currentCard = quizCards[currentIndex];
  const total = quizCards.length;

  function goNext(grade?: ReviewGrade) {
    if (grade !== undefined && currentCard) {
      onReview(currentCard.id, grade);
      if (grade === 5) {
        setCorrect((prev) => [...prev, currentCard]);
      } else {
        setWrong((prev) => [...prev, currentCard]);
      }
    }

    const isLast = currentIndex + 1 >= total;
    if (isLast) {
      setDone(true);
    } else {
      setCurrentIndex((i) => i + 1);
      setIsFlipped(false);
    }
  }

  function goPrev() {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
      setIsFlipped(false);
    }
  }

  function retakeAll() {
    setQuizCards(deck.cards);
    setCurrentIndex(0);
    setIsFlipped(false);
    setCorrect([]);
    setWrong([]);
    setDone(false);
  }

  function retakeWrong() {
    setQuizCards(wrong);
    setCurrentIndex(0);
    setIsFlipped(false);
    setCorrect([]);
    setWrong([]);
    setDone(false);
  }

  function getScoreMessage(score: number, total: number) {
    const pct = (score / total) * 100;
    if (pct === 100) return "Perfect score! You're a genius! 🔥";
    if (pct >= 80) return "Great job! Almost there! 💪";
    if (pct >= 60) return "Good effort! Keep practicing! 📚";
    if (pct >= 40) return "Keep going, you'll get there! 🙌";
    return "Don't give up, try again! 💡";
  }

  if (done) {
    const score = correct.length;
    const pct = Math.round((score / total) * 100);

    return (
      <div className="study-done">
        <div className="done-icon"><Trophy size={48} /></div>
        <h2>Quiz Complete!</h2>

        <div className="score-display">
          <span className="score-number">{score}/{total}</span>
          <span className="score-pct">{pct}%</span>
        </div>

        <p>{getScoreMessage(score, total)}</p>

        <div className="retake-buttons">
          <button className="retake-all-btn" onClick={retakeAll}>
            <RefreshCw size={16} /> Retake Entire Quiz
          </button>
          {wrong.length > 0 && (
            <button className="retake-wrong-btn" onClick={retakeWrong}>
              <RotateCcw size={16} /> Retake Wrong Ones ({wrong.length})
            </button>
          )}
        </div>

        <button className="exit-btn" onClick={onBack}>
          <X size={16} /> Exit to Home
        </button>
      </div>
    );
  }

  const progress = (currentIndex / total) * 100;

  return (
    <div className="study-view">
      <div className="study-topbar">
        <button className="exit-quiz-btn" onClick={onBack}>
          <X size={16} /> Exit Quiz
        </button>
        <div className="study-deck-name">{deck.name}</div>
        <div className="study-progress-text">
          {currentIndex + 1} / {total}
        </div>
      </div>

      <div className="study-progress-bar">
        <div className="study-progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="card-meta-row">
        <span className="topic-tag">{currentCard.topic}</span>
        <span className={`diff-badge diff-${currentCard.difficulty}`}>{currentCard.difficulty}</span>
      </div>

      <div
        className={`flashcard ${isFlipped ? 'flipped' : ''}`}
        onClick={() => !isFlipped && setIsFlipped(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === ' ' && !isFlipped && setIsFlipped(true)}
      >
        <div className="flashcard-inner">
          <div className="flashcard-front">
            <div className="card-label">QUESTION</div>
            <p>{currentCard.front}</p>
            {!isFlipped && <div className="tap-hint">Tap to reveal answer</div>}
          </div>
          <div className="flashcard-back">
            <div className="card-label">ANSWER</div>
            <p>{currentCard.back}</p>
          </div>
        </div>
      </div>

      {isFlipped && (
        <div className="grade-section">
          <p className="grade-prompt">
            How well did you know this?{' '}
            <span className="grade-optional">(optional)</span>
          </p>
          <div className="grade-buttons">
            {GRADE_LABELS.map(({ grade, label, className }) => (
              <button
                key={grade}
                className={`grade-btn ${className}`}
                onClick={() => goNext(grade)}
              >
                <span className={`grade-label ${className}`}>{label}</span>
              </button>
            ))}
          </div>
          <button className="skip-btn" onClick={() => goNext()}>
            Next <ChevronRight size={16} />
          </button>
        </div>
      )}

      {!isFlipped && (
        <div className="flip-hint-row">
          {currentIndex > 0 && (
            <button className="prev-btn" onClick={goPrev}>
              <ChevronLeft size={16} /> Previous
            </button>
          )}
          <button className="flip-btn" onClick={() => setIsFlipped(true)}>
            <RotateCcw size={16} /> Reveal Answer
          </button>
        </div>
      )}
    </div>
  );
}