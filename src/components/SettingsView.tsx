import { useState } from 'react';
import { Eye, EyeOff, Save, Trash2, CheckCircle } from 'lucide-react';
import { loadApiKey, saveApiKey, clearApiKey, getStorageSize } from '../utils/storage';

interface Props {
  deckCount: number;
  cardCount: number;
  onClearAll: () => void;
}

export function SettingsView({ deckCount, cardCount, onClearAll }: Props) {
  const [apiKey, setApiKey] = useState(loadApiKey);
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);

  function handleSaveKey() {
    saveApiKey(apiKey.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleClearKey() {
    clearApiKey();
    setApiKey('');
  }

  return (
    <div className="settings-view">
      <div className="settings-section">
        <h3>Groq API Key</h3>
        <p className="settings-desc">
          Your key is stored only in your browser's localStorage — never sent anywhere except directly to Groq.
          Get your free key at <a href="https://console.groq.com" target="_blank" rel="noreferrer">console.groq.com</a>.
        </p>
        <div className="api-key-row">
          <input
            type={showKey ? 'text' : 'password'}
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="gsk_..."
            className="text-input api-key-input"
          />
          <button className="icon-btn" onClick={() => setShowKey((v) => !v)} title="Toggle visibility">
            {showKey ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        <div className="key-actions">
          <button className="save-key-btn" onClick={handleSaveKey}>
            {saved ? <><CheckCircle size={16} /> Saved!</> : <><Save size={16} /> Save Key</>}
          </button>
          {apiKey && (
            <button className="clear-key-btn" onClick={handleClearKey}>
              <Trash2 size={16} /> Clear Key
            </button>
          )}
        </div>
      </div>

      <div className="settings-section">
        <h3>Storage</h3>
        <div className="storage-info">
          <div className="storage-row">
            <span>Decks</span><strong>{deckCount}</strong>
          </div>
          <div className="storage-row">
            <span>Total Cards</span><strong>{cardCount}</strong>
          </div>
          <div className="storage-row">
            <span>Storage Used</span><strong>{getStorageSize()}</strong>
          </div>
        </div>
        <button
          className="danger-btn"
          onClick={() => {
            if (confirm('Delete ALL decks and cards? This cannot be undone.')) {
              onClearAll();
            }
          }}
        >
          <Trash2 size={16} /> Clear All Data
        </button>
      </div>

      <div className="settings-section">
        <h3>About</h3>
        <p className="settings-desc">
          <strong>AI Flashcard Engine</strong> — v1.0.0<br />
          Generates smart flashcards from any text using Groq (Llama 3).<br />
          Uses the SM-2 spaced repetition algorithm for optimal review scheduling.<br />
          All data is stored locally in your browser.
        </p>
      </div>
    </div>
  );
}