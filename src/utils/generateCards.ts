import type { Flashcard } from '../types';
import { createNewCard } from './spacedRepetition';

interface RawCard {
  front: string;
  back: string;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

interface GenerateOptions {
  text: string;
  numCards?: number;
  onProgress?: (msg: string) => void;
}

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;

export async function generateFlashcards({
  text,
  numCards = 10,
  onProgress,
}: GenerateOptions): Promise<Flashcard[]> {
  onProgress?.('Sending text to Groq...');

  const prompt = `You are an expert educator specializing in spaced-repetition flashcard creation.
Given source text, extract the most important concepts and generate high-quality flashcards.

Rules:
- Each card should test ONE specific concept
- Front: a clear question or prompt (not too long)
- Back: concise, accurate answer (1-3 sentences max)
- Cover a variety of topics from the text
- Vary difficulty: easy (definitions/recall), medium (application), hard (analysis/synthesis)
- topic: a short label (2-4 words) for grouping related cards

You MUST respond with ONLY a valid JSON array, no markdown, no explanation:
[
  {
    "front": "question here",
    "back": "answer here",
    "topic": "Topic Label",
    "difficulty": "easy" | "medium" | "hard"
  }
]

Generate exactly ${numCards} flashcards from the following text:

${text.slice(0, 8000)}`;

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    const msg = (err as { error?: { message?: string } }).error?.message ?? response.statusText;
    throw new Error(`Groq API error: ${msg}`);
  }

  onProgress?.('Parsing flashcards...');

  const data = await response.json() as {
    choices: Array<{ message: { content: string } }>;
  };

  const rawText = data.choices[0]?.message?.content ?? '';
  const cleaned = rawText.replace(/```json|```/g, '').trim();
  const parsed = JSON.parse(cleaned) as RawCard[];

  if (!Array.isArray(parsed)) throw new Error('AI returned unexpected format');

  return parsed.map((c) =>
    createNewCard(c.front, c.back, c.topic, c.difficulty ?? 'medium')
  );
}