/**
 * Calculates Flesch Reading Ease and Flesch-Kincaid Grade Level for text
 */

function countSyllables(word: string): number {
  word = word.toLowerCase().trim();
  if (word.length <= 3) return 1;

  word = word.replace(/(?:[^laeiouy]|ed|es|e)$/, '');
  word = word.replace(/^y/, '');
  const syllables = word.match(/[aeiouy]{1,2}/g);
  return syllables ? syllables.length : 1;
}

export interface ReadabilityMetrics {
  readingEase: number; // 0 to 100
  gradeLevel: number;
  readingEaseLabel: string;
  gradeLabel: string;
}

export function calculateReadability(text: string): ReadabilityMetrics {
  const trimmed = text.trim();
  if (!trimmed) {
    return {
      readingEase: 0,
      gradeLevel: 0,
      readingEaseLabel: 'N/A',
      gradeLabel: 'N/A'
    };
  }

  const sentences = trimmed.split(/[.!?]+/).filter(Boolean);
  const words = trimmed.split(/\s+/).filter(Boolean);

  const totalSentences = Math.max(1, sentences.length);
  const totalWords = Math.max(1, words.length);

  let totalSyllables = 0;
  for (const w of words) {
    totalSyllables += countSyllables(w);
  }

  // Flesch Reading Ease: 206.835 - 1.015 * (words / sentences) - 84.6 * (syllables / words)
  const readingEaseRaw =
    206.835 - 1.015 * (totalWords / totalSentences) - 84.6 * (totalSyllables / totalWords);
  const readingEase = Math.min(100, Math.max(0, Math.round(readingEaseRaw)));

  // Flesch-Kincaid Grade Level: 0.39 * (words / sentences) + 11.8 * (syllables / words) - 15.59
  const gradeLevelRaw =
    0.39 * (totalWords / totalSentences) + 11.8 * (totalSyllables / totalWords) - 15.59;
  const gradeLevel = Math.max(1, Math.round(gradeLevelRaw * 10) / 10);

  let readingEaseLabel = 'Standard';
  if (readingEase >= 90) readingEaseLabel = 'Very Easy (5th Grade)';
  else if (readingEase >= 80) readingEaseLabel = 'Easy (6th Grade)';
  else if (readingEase >= 70) readingEaseLabel = 'Fairly Easy (7th Grade)';
  else if (readingEase >= 60) readingEaseLabel = 'Standard (8th-9th Grade)';
  else if (readingEase >= 50) readingEaseLabel = 'Moderate (High School)';
  else if (readingEase >= 30) readingEaseLabel = 'Challenging (College)';
  else readingEaseLabel = 'Very Complex (Academic)';

  let gradeLabel = `Grade ${Math.round(gradeLevel)}`;
  if (gradeLevel <= 6) gradeLabel = 'Elementary';
  else if (gradeLevel <= 9) gradeLabel = 'Middle School';
  else if (gradeLevel <= 12) gradeLabel = 'High School';
  else gradeLabel = 'College Level';

  return {
    readingEase,
    gradeLevel,
    readingEaseLabel,
    gradeLabel
  };
}
