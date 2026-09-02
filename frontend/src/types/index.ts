export type ToneType = 
  | 'natural'
  | 'casual'
  | 'professional'
  | 'academic'
  | 'friendly'
  | 'simple'
  | 'persuasive'
  | 'storytelling';

export type LevelType = 'light' | 'medium' | 'strong';

export interface ToneOption {
  id: ToneType;
  label: string;
  description: string;
  iconName: string;
}

export interface LevelOption {
  id: LevelType;
  label: string;
  description: string;
}

export interface HumanizeRequest {
  text: string;
  tone?: ToneType;
  level?: LevelType;
  customTone?: string;
}

export interface HumanizeResponse {
  success: boolean;
  humanized_text: string;
  original_word_count: number;
  output_word_count: number;
  character_count_original?: number;
  character_count_output?: number;
  tone?: ToneType;
  level?: LevelType;
  customTone?: string;
  is_demo?: boolean;
  generation_id?: string;
  message?: string;
}

export interface GenerationRecord {
  id: string;
  user_id: string;
  original_text: string;
  humanized_text: string;
  tone: string;
  level: string;
  original_word_count: number;
  output_word_count: number;
  created_at: string;
}

export interface UserStats {
  total_generations: number;
  total_words_processed: number;
}

export interface UserProfile {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
}
