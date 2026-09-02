import React from 'react';
import { AlertTriangle, Key } from 'lucide-react';

interface DemoBadgeProps {
  message?: string;
}

export const DemoBadge: React.FC<DemoBadgeProps> = ({ message }) => {
  return (
    <div className="w-full mb-4 px-4 py-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-900 dark:text-amber-200 flex items-start sm:items-center justify-between gap-3 text-sm animate-fade-in">
      <div className="flex items-start sm:items-center gap-2.5">
        <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5 sm:mt-0" />
        <div>
          <span className="font-semibold text-amber-800 dark:text-amber-300 mr-1.5">
            Demo Mode Active:
          </span>
          <span className="text-amber-700/90 dark:text-amber-300/90">
            {message ||
              'AI service is not configured. Add your Gemini API key to the backend environment variables (GEMINI_API_KEY).'}
          </span>
        </div>
      </div>
      <div className="shrink-0 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/20 text-xs font-medium text-amber-800 dark:text-amber-300">
        <Key className="w-3.5 h-3.5" />
        Demo Output
      </div>
    </div>
  );
};
