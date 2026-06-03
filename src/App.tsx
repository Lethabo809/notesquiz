import { useState, useEffect } from 'react';
import { Home, Zap, Settings, Sun, Moon } from 'lucide-react';
import { useDecks } from './hooks/useDecks';
import { HomeView } from './components/HomeView';
import { GenerateView } from './components/GenerateView';
import { StudyView } from './components/StudyView';
import { SettingsView } from './components/SettingsView';
import LandingPage from './components/landing';
import type { AppView, Deck, ReviewGrade } from './types';
import './App.css';

export default function App() {
  const { decks, createDeck, deleteDeck, reviewCard } = useDecks();
  const [view, setView] = useState<AppView>('landing');
  const [studyDeck, setStudyDeck] = useState<Deck | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('nq-theme') as 'dark' | 'light') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('nq-theme', theme);
  }, [theme]);

  function toggleTheme() {
    setTheme(t => t === 'dark' ? 'light' : 'dark');
  }

  function handleStudy(deck: Deck) {
    setStudyDeck(deck);
    setView('study');
  }

  function handleReview(cardId: string, grade: ReviewGrade) {
    if (!studyDeck) return;
    reviewCard(studyDeck.id, cardId, grade);
    setStudyDeck((prev) => {
      if (!prev) return prev;
      return decks.find((d) => d.id === prev.id) ?? prev;
    });
  }

  function handleCardsGenerated(name: string, desc: string, cards: import('./types').Flashcard[], source: string) {
    createDeck(name, desc, cards, source);
    setView('home');
  }

  function handleClearAll() {
    localStorage.removeItem('ai-flashcard-engine-decks');
    window.location.reload();
  }

  const totalCards = decks.reduce((s, d) => s + d.cards.length, 0);

  if (view === 'landing') {
    return <LandingPage onGetStarted={() => setView('home')} />;
  }

  if (view === 'study' && studyDeck) {
    const liveDeck = decks.find((d) => d.id === studyDeck.id) ?? studyDeck;
    return (
      <StudyView
        deck={liveDeck}
        onReview={handleReview}
        onBack={() => { setView('home'); setStudyDeck(null); }}
      />
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="logo">
          <svg width="32" height="32" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" rx="18" fill="#0a0a0a"/>
            <path d="M50,12 C56,12 64,15 70,21 C76,27 78,34 82,40 C87,47 92,50 92,58 C92,66 87,72 82,76 C78,80 74,82 72,87 C70,92 64,94 58,94 C54,94 51,92 50,92 C49,92 46,94 42,94 C36,94 30,92 28,87 C26,82 22,80 18,76 C13,72 8,66 8,58 C8,50 13,47 18,40 C22,34 24,27 30,21 C36,15 44,12 50,12Z" fill="#0a0a0a" stroke="#00ffb4" stroke-width="2.5"/>
            <line x1="50" y1="13" x2="50" y2="91" stroke="#00ffb4" stroke-width="1" strokeDasharray="3,3" opacity="0.5"/>
            <polyline points="18,50 28,50 28,38 38,38" fill="none" stroke="#00ffb4" stroke-width="1.2" opacity="0.7"/>
            <polyline points="16,62 28,62 28,72 38,72" fill="none" stroke="#00ffb4" stroke-width="1.2" opacity="0.6"/>
            <polyline points="22,38 22,28 35,28" fill="none" stroke="#00ffb4" stroke-width="1.2" opacity="0.5"/>
            <polyline points="82,50 72,50 72,38 62,38" fill="none" stroke="#00ffb4" stroke-width="1.2" opacity="0.7"/>
            <polyline points="84,62 72,62 72,72 62,72" fill="none" stroke="#00ffb4" stroke-width="1.2" opacity="0.6"/>
            <polyline points="78,38 78,28 65,28" fill="none" stroke="#00ffb4" stroke-width="1.2" opacity="0.5"/>
            <circle cx="28" cy="50" r="2.2" fill="#00ffb4"/>
            <circle cx="28" cy="38" r="2.2" fill="#00ffb4"/>
            <circle cx="38" cy="38" r="2.2" fill="#00ffb4"/>
            <circle cx="28" cy="62" r="2.2" fill="#00ffb4"/>
            <circle cx="28" cy="72" r="2.2" fill="#00ffb4"/>
            <circle cx="38" cy="72" r="2.2" fill="#00ffb4"/>
            <circle cx="22" cy="28" r="2.2" fill="#00ffb4"/>
            <circle cx="72" cy="50" r="2.2" fill="#00ffb4"/>
            <circle cx="72" cy="38" r="2.2" fill="#00ffb4"/>
            <circle cx="62" cy="38" r="2.2" fill="#00ffb4"/>
            <circle cx="72" cy="62" r="2.2" fill="#00ffb4"/>
            <circle cx="72" cy="72" r="2.2" fill="#00ffb4"/>
            <circle cx="62" cy="72" r="2.2" fill="#00ffb4"/>
            <circle cx="78" cy="28" r="2.2" fill="#00ffb4"/>
            <circle cx="50" cy="44" r="3" fill="#00ffb4"/>
            <text x="50" y="66" fontFamily="Arial Black, sans-serif" fontSize="26" fontWeight="900" fill="#f0ede6" textAnchor="middle" letterSpacing="1">NQ</text>
          </svg>
          <span className="logo-text">Notes<span className="accent">Quiz</span></span>
        </div>
        <nav className="nav">
          <button className={`nav-btn ${view === 'home' ? 'active' : ''}`} onClick={() => setView('home')}>
            <Home size={18} />
            <span>Decks</span>
          </button>
          <button className={`nav-btn ${view === 'generate' ? 'active' : ''}`} onClick={() => setView('generate')}>
            <Zap size={18} />
            <span>Generate</span>
          </button>
          <button className={`nav-btn ${view === 'settings' ? 'active' : ''}`} onClick={() => setView('settings')}>
            <Settings size={18} />
            <span>Settings</span>
          </button>
          <button className="theme-toggle" onClick={toggleTheme} title="Toggle theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>
      </header>

      <main className="app-main">
        {view === 'home' && (
          <HomeView
            decks={decks}
            onStudy={handleStudy}
            onDelete={deleteDeck}
            onGenerate={() => setView('generate')}
          />
        )}
        {view === 'generate' && (
          <GenerateView
            onCardsGenerated={handleCardsGenerated}
            onGoSettings={() => setView('settings')}
          />
        )}
        {view === 'settings' && (
          <SettingsView
            deckCount={decks.length}
            cardCount={totalCards}
            onClearAll={handleClearAll}
          />
        )}
      </main>
    </div>
  );
}