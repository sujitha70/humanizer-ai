import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { config } from '../config/env';
import { GenerationRecord, UserStats } from '../types';

let supabaseClient: SupabaseClient | null = null;

if (config.isSupabaseConfigured) {
  try {
    const keyToUse = config.supabaseServiceRoleKey || config.supabaseAnonKey;
    supabaseClient = createClient(config.supabaseUrl, keyToUse, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    });
  } catch (err) {
    console.warn('Failed to initialize Supabase client:', err);
  }
}

// In-memory mock store for demo/guest mode
const inMemoryGenerations: Record<string, GenerationRecord[]> = {};

export const supabaseService = {
  getClient(): SupabaseClient | null {
    return supabaseClient;
  },

  /**
   * Save a generation record for an authenticated user
   */
  async saveGeneration(params: {
    userId: string;
    originalText: string;
    humanizedText: string;
    tone: string;
    level: string;
    originalWordCount: number;
    outputWordCount: number;
  }): Promise<string> {
    const { userId, originalText, humanizedText, tone, level, originalWordCount, outputWordCount } = params;

    if (supabaseClient) {
      const { data, error } = await supabaseClient
        .from('generations')
        .insert({
          user_id: userId,
          original_text: originalText,
          humanized_text: humanizedText,
          tone,
          level,
          original_word_count: originalWordCount,
          output_word_count: outputWordCount
        })
        .select('id')
        .single();

      if (error) {
        console.error('Error saving generation to Supabase:', error);
      } else if (data?.id) {
        return data.id;
      }
    }

    // In-memory fallback
    const genId = 'gen_' + Math.random().toString(36).substring(2, 11);
    const newRecord: GenerationRecord = {
      id: genId,
      user_id: userId,
      original_text: originalText,
      humanized_text: humanizedText,
      tone,
      level,
      original_word_count: originalWordCount,
      output_word_count: outputWordCount,
      created_at: new Date().toISOString()
    };

    if (!inMemoryGenerations[userId]) {
      inMemoryGenerations[userId] = [];
    }
    inMemoryGenerations[userId].unshift(newRecord);

    return genId;
  },

  /**
   * Fetch generation history for a user
   */
  async getHistory(userId: string, search?: string, limit: number = 50): Promise<GenerationRecord[]> {
    if (supabaseClient) {
      let query = supabaseClient
        .from('generations')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (search) {
        query = query.ilike('original_text', `%${search}%`);
      }

      const { data, error } = await query;
      if (error) {
        console.error('Error fetching history from Supabase:', error);
      } else if (data) {
        return data as GenerationRecord[];
      }
    }

    // In-memory fallback
    const userItems = inMemoryGenerations[userId] || [];
    if (!search) {
      return userItems.slice(0, limit);
    }
    const q = search.toLowerCase();
    return userItems
      .filter(
        item =>
          item.original_text.toLowerCase().includes(q) ||
          item.humanized_text.toLowerCase().includes(q) ||
          item.tone.toLowerCase().includes(q)
      )
      .slice(0, limit);
  },

  /**
   * Get single generation by ID
   */
  async getGenerationById(userId: string, generationId: string): Promise<GenerationRecord | null> {
    if (supabaseClient) {
      const { data, error } = await supabaseClient
        .from('generations')
        .select('*')
        .eq('id', generationId)
        .eq('user_id', userId)
        .single();

      if (!error && data) {
        return data as GenerationRecord;
      }
    }

    const userItems = inMemoryGenerations[userId] || [];
    return userItems.find(i => i.id === generationId) || null;
  },

  /**
   * Delete a generation record
   */
  async deleteGeneration(userId: string, generationId: string): Promise<boolean> {
    if (supabaseClient) {
      const { error } = await supabaseClient
        .from('generations')
        .delete()
        .eq('id', generationId)
        .eq('user_id', userId);

      return !error;
    }

    if (inMemoryGenerations[userId]) {
      inMemoryGenerations[userId] = inMemoryGenerations[userId].filter(i => i.id !== generationId);
      return true;
    }
    return false;
  },

  /**
   * Clear all history for a user
   */
  async clearHistory(userId: string): Promise<boolean> {
    if (supabaseClient) {
      const { error } = await supabaseClient
        .from('generations')
        .delete()
        .eq('user_id', userId);

      return !error;
    }

    inMemoryGenerations[userId] = [];
    return true;
  },

  /**
   * Get user dashboard statistics
   */
  async getUserStats(userId: string): Promise<UserStats> {
    if (supabaseClient) {
      const { data, error } = await supabaseClient
        .from('generations')
        .select('original_word_count')
        .eq('user_id', userId);

      if (!error && data) {
        const totalGenerations = data.length;
        const totalWords = data.reduce((acc, curr) => acc + (curr.original_word_count || 0), 0);
        return {
          total_generations: totalGenerations,
          total_words_processed: totalWords
        };
      }
    }

    const userItems = inMemoryGenerations[userId] || [];
    return {
      total_generations: userItems.length,
      total_words_processed: userItems.reduce((acc, curr) => acc + (curr.original_word_count || 0), 0)
    };
  }
};
