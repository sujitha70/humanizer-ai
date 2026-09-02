import React, { useState } from 'react';
import { ToneType, LevelType } from '../../types';
import {
  Sparkles,
  Coffee,
  Briefcase,
  GraduationCap,
  Smile,
  BookOpen,
  Flame,
  Feather,
  Sliders,
  Wand2,
  ChevronDown
} from 'lucide-react';

interface SettingsBarProps {
  tone: ToneType;
  setTone: (tone: ToneType) => void;
  level: LevelType;
  setLevel: (level: LevelType) => void;
  customTone: string;
  setCustomTone: (custom: string) => void;
  disabled?: boolean;
}

export const TONE_CONFIG: Record<
  ToneType,
  { label: string; desc: string; icon: React.ReactNode }
> = {
  natural: {
    label: 'Natural',
    desc: 'Normal conversational human writing',
    icon: <Sparkles className="w-4 h-4 text-indigo-500" />
  },
  casual: {
    label: 'Casual',
    desc: 'Relaxed and friendly language',
    icon: <Coffee className="w-4 h-4 text-amber-500" />
  },
  professional: {
    label: 'Professional',
    desc: 'Clear & polished workplace writing',
    icon: <Briefcase className="w-4 h-4 text-blue-500" />
  },
  academic: {
    label: 'Academic',
    desc: 'Formal but natural academic writing',
    icon: <GraduationCap className="w-4 h-4 text-purple-500" />
  },
  friendly: {
    label: 'Friendly',
    desc: 'Warm and approachable writing',
    icon: <Smile className="w-4 h-4 text-emerald-500" />
  },
  simple: {
    label: 'Simple',
    desc: 'Easy-to-understand plain language',
    icon: <BookOpen className="w-4 h-4 text-cyan-500" />
  },
  persuasive: {
    label: 'Persuasive',
    desc: 'Engaging and convincing writing',
    icon: <Flame className="w-4 h-4 text-orange-500" />
  },
  storytelling: {
    label: 'Storytelling',
    desc: 'Natural narrative & vivid rhythm',
    icon: <Feather className="w-4 h-4 text-rose-500" />
  }
};

export const LEVEL_CONFIG: Record<LevelType, { label: string; desc: string }> = {
  light: {
    label: 'Light',
    desc: 'Small changes to wording and sentence flow'
  },
  medium: {
    label: 'Medium',
    desc: 'Moderate rewriting with natural phrasing'
  },
  strong: {
    label: 'Strong',
    desc: 'Substantial rewriting while preserving meaning'
  }
};

export const SettingsBar: React.FC<SettingsBarProps> = ({
  tone,
  setTone,
  level,
  setLevel,
  customTone,
  setCustomTone,
  disabled = false
}) => {
  const [showCustomPrompt, setShowCustomPrompt] = useState(Boolean(customTone));

  return (
    <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-sm mb-6 transition-colors space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        {/* Tone Selector */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-indigo-500" />
              Writing Tone
            </label>
            <span className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">
              {TONE_CONFIG[tone].desc}
            </span>
          </div>

          {/* Tone Chips */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
            {(Object.keys(TONE_CONFIG) as ToneType[]).map((key) => {
              const item = TONE_CONFIG[key];
              const isSelected = tone === key;

              return (
                <button
                  key={key}
                  type="button"
                  disabled={disabled}
                  onClick={() => setTone(key)}
                  className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-center transition-all ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-semibold shadow-sm ring-1 ring-indigo-500/20'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  } ${disabled ? 'opacity-60 cursor-not-allowed' : ''}`}
                >
                  <div className="mb-1">{item.icon}</div>
                  <span className="text-xs">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Humanization Level */}
        <div className="lg:w-80 lg:pl-5 lg:border-l lg:border-slate-200 dark:lg:border-slate-800 shrink-0">
          <div className="flex items-center justify-between mb-2.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Humanization Level
            </label>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {LEVEL_CONFIG[level].label}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {(Object.keys(LEVEL_CONFIG) as LevelType[]).map((key) => {
              const item = LEVEL_CONFIG[key];
              const isSelected = level === key;

              return (
                <button
                  key={key}
                  type="button"
                  disabled={disabled}
                  onClick={() => setLevel(key)}
                  className={`py-2 px-3 rounded-xl border text-center transition-all ${
                    isSelected
                      ? 'border-indigo-600 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold shadow-md shadow-indigo-500/20'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  } ${disabled ? 'opacity-60 cursor-not-allowed' : ''}`}
                >
                  <span className="text-xs font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2">
            {LEVEL_CONFIG[level].desc}
          </p>
        </div>
      </div>

      {/* Custom Persona / Tone Collapsible Input */}
      <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
        <button
          type="button"
          onClick={() => setShowCustomPrompt(!showCustomPrompt)}
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
          <Wand2 className="w-3.5 h-3.5 text-purple-500" />
          <span>{showCustomPrompt ? 'Hide Custom Persona Instructions' : '+ Add Custom Persona or Style Nuance'}</span>
        </button>

        {showCustomPrompt && (
          <div className="mt-2.5 animate-fade-in">
            <input
              type="text"
              value={customTone}
              onChange={(e) => setCustomTone(e.target.value)}
              disabled={disabled}
              placeholder="e.g. Sound like an approachable Silicon Valley founder, or an encouraging college tutor..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
          </div>
        )}
      </div>
    </div>
  );
};
