import { GoogleGenerativeAI } from '@google/generative-ai';
import { config } from '../config/env';
import { ToneType, LevelType } from '../types';

// Tone guidance mappings
const TONE_INSTRUCTIONS: Record<ToneType, string> = {
  natural: 'Normal conversational human writing. Balanced, organic, and articulate without stiffness.',
  casual: 'Relaxed, informal, friendly, and approachable language with natural contractions.',
  professional: 'Clear, crisp, polished workplace-style writing that is confident and direct.',
  academic: 'Formal, thoughtful, and analytical academic writing without convoluted jargon.',
  friendly: 'Warm, positive, engaging, and empathetic writing that connects with the reader.',
  simple: 'Extremely easy-to-understand language, short sentences, and high plain-English readability.',
  persuasive: 'More engaging, active, compelling, and convincing writing with punchy rhythm.',
  storytelling: 'Natural narrative style, vivid pacing, and evocative cadence.'
};

// Humanization level guidance mappings
const LEVEL_INSTRUCTIONS: Record<LevelType, string> = {
  light: 'Light humanization: Small changes to wording and sentence structure with improved flow.',
  medium: 'Medium humanization: Moderate rewriting with improved flow, varied syntax, and natural phrasing.',
  strong: 'Strong humanization: Substantial rewriting with deep phrasing and rhythm restructuring while preserving core meaning.'
};

/**
 * Builds the AI system prompt strictly as defined in Section 12 of spec.md
 */
function buildHumanizePrompt(text: string, tone: ToneType, level: LevelType, customTone?: string): string {
  const toneDesc = TONE_INSTRUCTIONS[tone] || TONE_INSTRUCTIONS.natural;
  const levelDesc = LEVEL_INSTRUCTIONS[level] || LEVEL_INSTRUCTIONS.medium;

  const customInstruction = customTone?.trim()
    ? `\nCustom Persona / Tone Details from User:\n"${customTone.trim()}"\nApply these nuances while maintaining natural human flow.`
    : '';

  return `You are an expert human editor.

Rewrite the provided text so that it sounds natural, clear, readable, and personal.

Rules:
1. Preserve the original meaning.
2. Do not invent facts.
3. Do not remove important information.
4. Use natural vocabulary.
5. Vary sentence length naturally.
6. Vary sentence structures.
7. Avoid repetitive phrases.
8. Avoid unnecessary sophisticated vocabulary.
9. Avoid generic AI-style wording.
10. Avoid unnecessary introductions.
11. Avoid repetitive conclusions.
12. Maintain the requested tone.
13. Preserve technical terms when necessary.
14. Do not intentionally introduce spelling or grammar mistakes.
15. Do not add information that isn't present in the original.
16. Return only the rewritten text.

Tone:
${tone} (${toneDesc})${customInstruction}

Humanization level:
${level} (${levelDesc})

Text:
${text}`;
}

/**
 * Clearly labeled algorithmic transformation for development/demo mode when Gemini API key is not configured
 */
function runDemoModeHumanizer(text: string, tone: ToneType, level: LevelType): string {
  // Cliché replacement dictionary
  const replacements: Array<[RegExp, string]> = [
    [/\bIn conclusion\b/gi, 'To wrap things up'],
    [/\bFurthermore\b/gi, 'Also'],
    [/\bMoreover\b/gi, 'What is more'],
    [/\bAdditionally\b/gi, 'Plus'],
    [/\bIt is important to note that\b/gi, 'Notice that'],
    [/\bIt is crucial to remember that\b/gi, 'Remember that'],
    [/\bIn today's fast-paced world\b/gi, 'Today'],
    [/\bIn the modern era\b/gi, 'Right now'],
    [/\bdelve into\b/gi, 'explore'],
    [/\btapestry of\b/gi, 'mix of'],
    [/\ba plethora of\b/gi, 'plenty of'],
    [/\butilize\b/gi, 'use'],
    [/\bfacilitate\b/gi, 'help with'],
    [/\bimperative\b/gi, 'essential'],
    [/\btestament to\b/gi, 'proof of'],
    [/\bcomprehensive understanding\b/gi, 'solid grasp'],
    [/\bstate-of-the-art\b/gi, 'modern'],
    [/\bseamlessly integrate\b/gi, 'fit together smoothly']
  ];

  let output = text;

  for (const [pattern, replacement] of replacements) {
    output = output.replace(pattern, replacement);
  }

  if (tone === 'casual' || tone === 'friendly') {
    output = output
      .replace(/\bcannot\b/gi, "can't")
      .replace(/\bdo not\b/gi, "don't")
      .replace(/\bit is\b/gi, "it's")
      .replace(/\bwe are\b/gi, "we're")
      .replace(/\bthey are\b/gi, "they're")
      .replace(/\bwill not\b/gi, "won't");
  } else if (tone === 'simple') {
    output = output
      .replace(/\bdemonstrates\b/gi, 'shows')
      .replace(/\bnevertheless\b/gi, 'still')
      .replace(/\bconsequently\b/gi, 'so')
      .replace(/\bsubsequently\b/gi, 'then');
  }

  return output.replace(/\s{2,}/g, ' ').trim();
}

/**
 * Humanizes text via Gemini API or falls back to clearly labeled Demo Mode
 */
export async function humanizeText(
  text: string,
  tone: ToneType = 'natural',
  level: LevelType = 'medium',
  customTone?: string
): Promise<{ humanized_text: string; is_demo: boolean; message?: string }> {
  const trimmed = text.trim();
  if (!trimmed) {
    throw new Error('Please enter some text first.');
  }

  // Check if Gemini API key is configured
  if (!config.isGeminiConfigured) {
    const demoResult = runDemoModeHumanizer(trimmed, tone, level);
    return {
      humanized_text: demoResult,
      is_demo: true,
      message: 'AI service is not configured. Add your Gemini API key to the backend environment variables (GEMINI_API_KEY). Running in Demo Mode.'
    };
  }

  try {
    const genAI = new GoogleGenerativeAI(config.geminiApiKey);
    const model = genAI.getGenerativeModel({
      model: 'gemini-3.6-flash',
      generationConfig: {
        temperature: level === 'light' ? 0.4 : level === 'medium' ? 0.7 : 0.9,
        topP: 0.95,
        maxOutputTokens: 3000
      }
    });

    const prompt = buildHumanizePrompt(trimmed, tone, level, customTone);
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const responseText = response.text()?.trim();

    if (!responseText) {
      throw new Error('Received an empty response from the AI model.');
    }

    return {
      humanized_text: responseText,
      is_demo: false
    };
  } catch (err: any) {
    console.error('Gemini API Error:', err.message || err);
    // Graceful fallback labeled with notice
    const demoResult = runDemoModeHumanizer(trimmed, tone, level);
    return {
      humanized_text: demoResult,
      is_demo: true,
      message: `Gemini API notice: ${err.message || 'Processing fallback'}. Running in Demo Mode.`
    };
  }
}
