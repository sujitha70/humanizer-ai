import React from 'react';
import { useLocation } from 'react-router-dom';
import { HumanizerStudio } from '../components/humanizer/HumanizerStudio';
import { ToneType } from '../types';

export const HumanizePage: React.FC = () => {
  const location = useLocation();
  const state = location.state as { text?: string; tone?: ToneType } | null;

  return (
    <div className="py-6 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 text-center sm:text-left">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          AI Text Humanizer Studio
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Paste your AI-generated text below, customize your tone, and generate natural, human-written phrasing.
        </p>
      </div>

      <HumanizerStudio
        initialText={state?.text || ''}
        initialTone={state?.tone || 'natural'}
      />
    </div>
  );
};
