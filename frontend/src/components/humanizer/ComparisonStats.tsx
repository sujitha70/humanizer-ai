import React from 'react';
import { BarChart3, TrendingDown, TrendingUp, Info, BookOpen, Sparkles } from 'lucide-react';
import { calculateReadability } from '../../utils/readability';

interface ComparisonStatsProps {
  originalText?: string;
  humanizedText?: string;
  originalWords: number;
  originalChars: number;
  outputWords: number;
  outputChars: number;
  tone: string;
  level: string;
}

export const ComparisonStats: React.FC<ComparisonStatsProps> = ({
  originalText = '',
  humanizedText = '',
  originalWords,
  originalChars,
  outputWords,
  outputChars,
  tone,
  level
}) => {
  const wordDiff = outputWords - originalWords;
  const charDiff = outputChars - originalChars;

  const origReadability = originalText ? calculateReadability(originalText) : null;
  const humanReadability = humanizedText ? calculateReadability(humanizedText) : null;

  const easeDiff =
    origReadability && humanReadability
      ? humanReadability.readingEase - origReadability.readingEase
      : 0;

  return (
    <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm mt-6 animate-fade-in transition-colors space-y-5">
      <div className="flex items-center justify-between">
        <h4 className="font-semibold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-indigo-500" />
          Text Comparison & Readability Analytics
        </h4>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
            Tone: {tone.charAt(0).toUpperCase() + tone.slice(1)}
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
            Level: {level.charAt(0).toUpperCase() + level.slice(1)}
          </span>
        </div>
      </div>

      {/* Main Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* Original Word Count */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Original Words</p>
          <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">{originalWords}</p>
          <span className="text-[11px] text-slate-400">{originalChars} characters</span>
        </div>

        {/* Humanized Word Count */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Humanized Words</p>
          <p className="text-xl font-bold text-indigo-600 dark:text-indigo-400 mt-1">{outputWords}</p>
          <span className="text-[11px] text-slate-400">{outputChars} characters</span>
        </div>

        {/* Word Difference */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Word Difference</p>
          <div className="flex items-center gap-1.5 mt-1">
            {wordDiff < 0 ? (
              <TrendingDown className="w-4 h-4 text-emerald-500" />
            ) : wordDiff > 0 ? (
              <TrendingUp className="w-4 h-4 text-blue-500" />
            ) : null}
            <p className="text-xl font-bold text-slate-900 dark:text-white">
              {wordDiff > 0 ? `+${wordDiff}` : wordDiff}
            </p>
          </div>
          <span className="text-[11px] text-slate-400">
            {wordDiff === 0 ? 'Exact count' : wordDiff < 0 ? 'More concise' : 'Expanded flow'}
          </span>
        </div>

        {/* Character Difference */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Characters Changed</p>
          <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">
            {charDiff > 0 ? `+${charDiff}` : charDiff}
          </p>
          <span className="text-[11px] text-slate-400">Structural adjustment</span>
        </div>
      </div>

      {/* Readability Scorecard (New Feature) */}
      {origReadability && humanReadability && (
        <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-50/70 via-purple-50/70 to-emerald-50/70 dark:from-indigo-950/30 dark:via-purple-950/30 dark:to-emerald-950/30 border border-indigo-100 dark:border-indigo-900/40 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              Flesch Reading Ease & Grade Level
            </span>
            {easeDiff > 0 && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <Sparkles className="w-3 h-3" />
                +{easeDiff} pts easier to read
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-white/80 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800/60">
              <span className="text-slate-500 dark:text-slate-400 block font-medium">
                Original Draft:
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-base font-bold text-slate-900 dark:text-white">
                  {origReadability.readingEase}/100
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  ({origReadability.readingEaseLabel})
                </span>
              </div>
              <span className="text-[11px] text-slate-400 block mt-0.5">
                Target: {origReadability.gradeLabel}
              </span>
            </div>

            <div className="p-3 rounded-lg bg-white/80 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800/60">
              <span className="text-slate-500 dark:text-slate-400 block font-medium">
                Humanized Draft:
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-base font-bold text-emerald-600 dark:text-emerald-400">
                  {humanReadability.readingEase}/100
                </span>
                <span className="text-slate-600 dark:text-slate-300 font-medium">
                  ({humanReadability.readingEaseLabel})
                </span>
              </div>
              <span className="text-[11px] text-slate-400 block mt-0.5">
                Target: {humanReadability.gradeLabel}
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
        <Info className="w-4 h-4 shrink-0 text-slate-400" />
        <span>
          Readability metrics use the standard Flesch-Kincaid index to measure clarity and accessibility.
        </span>
      </div>
    </div>
  );
};
