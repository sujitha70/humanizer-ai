import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { humanizeText } from '../services/aiService';
import { supabaseService } from '../services/supabaseService';
import { ToneType, LevelType } from '../types';

const humanizeSchema = z.object({
  text: z
    .string({ required_error: 'Please enter some text first.' })
    .min(1, 'Please enter some text first.')
    .max(15000, 'Text exceeds the maximum allowed length of 15,000 characters.'),
  tone: z
    .enum([
      'natural',
      'casual',
      'professional',
      'academic',
      'friendly',
      'simple',
      'persuasive',
      'storytelling'
    ])
    .default('natural'),
  level: z.enum(['light', 'medium', 'strong']).default('medium'),
  customTone: z.string().max(300, 'Custom tone must be 300 characters or less.').optional()
});

function countWords(text: string): number {
  if (!text || !text.trim()) return 0;
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export async function handleHumanize(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parseResult = humanizeSchema.safeParse(req.body);
    if (!parseResult.success) {
      res.status(400).json({
        success: false,
        message: parseResult.error.errors[0]?.message || 'Please enter some text first.'
      });
      return;
    }

    const { text, tone, level, customTone } = parseResult.data;
    const originalWordCount = countWords(text);
    const originalCharCount = text.length;

    // Call AI humanization service
    const result = await humanizeText(text, tone as ToneType, level as LevelType, customTone);
    const outputWordCount = countWords(result.humanized_text);
    const outputCharCount = result.humanized_text.length;

    let generationId: string | undefined = undefined;

    // If user is authenticated, save generation to history
    if (req.user?.id) {
      try {
        generationId = await supabaseService.saveGeneration({
          userId: req.user.id,
          originalText: text,
          humanizedText: result.humanized_text,
          tone,
          level,
          originalWordCount,
          outputWordCount
        });
      } catch (dbErr) {
        console.warn('Failed to persist generation to DB:', dbErr);
      }
    }

    res.json({
      success: true,
      humanized_text: result.humanized_text,
      original_word_count: originalWordCount,
      output_word_count: outputWordCount,
      character_count_original: originalCharCount,
      character_count_output: outputCharCount,
      tone,
      level,
      is_demo: result.is_demo,
      generation_id: generationId,
      message: result.message
    });
  } catch (error) {
    next(error);
  }
}
