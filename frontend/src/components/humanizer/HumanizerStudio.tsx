import React, { useState, useEffect } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { api } from '../../lib/api';
import { ToneType, LevelType, HumanizeResponse } from '../../types';
import { SettingsBar } from './SettingsBar';
import { InputEditor } from './InputEditor';
import { OutputEditor } from './OutputEditor';
import { ComparisonStats } from './ComparisonStats';
import { DemoBadge } from './DemoBadge';
import { toast } from '../ui/Toast';

interface HumanizerStudioProps {
  initialText?: string;
  initialTone?: ToneType;
}

export const HumanizerStudio: React.FC<HumanizerStudioProps> = ({
  initialText = '',
  initialTone = 'natural'
}) => {
  const [originalText, setOriginalText] = useState(initialText);
  const [humanizedText, setHumanizedText] = useState('');
  const [tone, setTone] = useState<ToneType>(initialTone);
  const [level, setLevel] = useState<LevelType>('medium');
  const [customTone, setCustomTone] = useState('');
  const [loading, setLoading] = useState(false);
  const [lastResponse, setLastResponse] = useState<HumanizeResponse | null>(null);
  const [isDemo, setIsDemo] = useState(false);
  const [demoMessage, setDemoMessage] = useState('');

  useEffect(() => {
    if (initialText) {
      setOriginalText(initialText);
    }
  }, [initialText]);

  // Word & Char counts
  const originalWordCount = originalText.trim() ? originalText.trim().split(/\s+/).filter(Boolean).length : 0;
  const originalCharCount = originalText.length;
  const outputWordCount = humanizedText.trim() ? humanizedText.trim().split(/\s+/).filter(Boolean).length : 0;
  const outputCharCount = humanizedText.length;

  const handleHumanize = async () => {
    const trimmed = originalText.trim();
    if (!trimmed) {
      toast.error('Please enter some text first.');
      return;
    }

    if (trimmed.length > 15000) {
      toast.error('Your text exceeds the 15,000 character limit. Please shorten it.');
      return;
    }

    setLoading(true);

    try {
      const response = await api.humanize({
        text: trimmed,
        tone,
        level,
        customTone: customTone.trim() || undefined
      });

      if (response.success) {
        setHumanizedText(response.humanized_text);
        setLastResponse(response);
        setIsDemo(Boolean(response.is_demo));
        setDemoMessage(response.message || '');
        toast.success('Your text has been humanized successfully!');
      } else {
        toast.error(response.message || 'Failed to humanize text.');
      }
    } catch (err: any) {
      const msg = err.response?.data?.message || err.message || 'Network error. Please try again.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleClearAll = () => {
    setOriginalText('');
    setHumanizedText('');
    setCustomTone('');
    setLastResponse(null);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Demo Mode Notice if detected */}
      {isDemo && <DemoBadge message={demoMessage} />}

      {/* Tone, Level, and Custom Persona Settings Panel */}
      <SettingsBar
        tone={tone}
        setTone={setTone}
        level={level}
        setLevel={setLevel}
        customTone={customTone}
        setCustomTone={setCustomTone}
        disabled={loading}
      />

      {/* Dual Panel Workspace (Desktop: Grid 2-col, Mobile: Stacked) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Input Panel */}
        <div className="flex flex-col">
          <InputEditor
            text={originalText}
            setText={setOriginalText}
            wordCount={originalWordCount}
            charCount={originalCharCount}
            onClear={() => setOriginalText('')}
            onLoadSample={(sample) => setOriginalText(sample)}
            disabled={loading}
          />
        </div>

        {/* Output Panel */}
        <div className="flex flex-col">
          <OutputEditor
            humanizedText={humanizedText}
            setHumanizedText={setHumanizedText}
            wordCount={outputWordCount}
            charCount={outputCharCount}
            loading={loading}
            onRegenerate={handleHumanize}
            onClear={() => setHumanizedText('')}
            hasOriginalText={Boolean(originalText.trim())}
          />
        </div>
      </div>

      {/* Primary Action Button */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          type="button"
          onClick={handleHumanize}
          disabled={loading || !originalText.trim()}
          className={`w-full sm:w-auto min-w-[260px] px-8 py-4 rounded-2xl text-base font-bold text-white shadow-xl flex items-center justify-center gap-2.5 transition-all transform active:scale-95 ${
            loading || !originalText.trim()
              ? 'bg-slate-300 dark:bg-slate-800 cursor-not-allowed opacity-60 shadow-none'
              : 'bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-indigo-500/25 hover:shadow-indigo-500/35 hover:-translate-y-0.5'
          }`}
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Humanizing your text...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 text-amber-300" />
              <span>✨ Humanize Text</span>
            </>
          )}
        </button>

        {(originalText || humanizedText) && (
          <button
            type="button"
            onClick={handleClearAll}
            disabled={loading}
            className="w-full sm:w-auto px-6 py-4 rounded-2xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 transition-colors"
          >
            Reset All
          </button>
        )}
      </div>

      {/* Comparison Statistics & Readability Analytics */}
      {humanizedText && lastResponse && (
        <ComparisonStats
          originalText={originalText}
          humanizedText={humanizedText}
          originalWords={lastResponse.original_word_count || originalWordCount}
          originalChars={lastResponse.character_count_original || originalCharCount}
          outputWords={lastResponse.output_word_count || outputWordCount}
          outputChars={lastResponse.character_count_output || outputCharCount}
          tone={tone}
          level={level}
        />
      )}
    </div>
  );
};
