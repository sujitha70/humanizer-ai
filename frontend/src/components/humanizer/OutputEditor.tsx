import React, { useState } from 'react';
import { Copy, Check, Download, RotateCw, Trash2, Sparkles, FileCode, BookOpen } from 'lucide-react';
import confetti from 'canvas-confetti';
import { toast } from '../ui/Toast';
import { calculateReadability } from '../../utils/readability';

interface OutputEditorProps {
  humanizedText: string;
  setHumanizedText: (text: string) => void;
  wordCount: number;
  charCount: number;
  loading: boolean;
  onRegenerate: () => void;
  onClear: () => void;
  hasOriginalText: boolean;
}

export const OutputEditor: React.FC<OutputEditorProps> = ({
  humanizedText,
  setHumanizedText,
  wordCount,
  charCount,
  loading,
  onRegenerate,
  onClear,
  hasOriginalText
}) => {
  const [copied, setCopied] = useState(false);
  const [downloadDropdown, setDownloadDropdown] = useState(false);

  const readability = humanizedText ? calculateReadability(humanizedText) : null;

  const handleCopy = async () => {
    if (!humanizedText) return;
    try {
      await navigator.clipboard.writeText(humanizedText);
      setCopied(true);
      toast.success('Humanized text copied to clipboard!', 'Copied');

      confetti({
        particleCount: 25,
        spread: 40,
        origin: { y: 0.8 }
      });

      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      toast.error('Failed to copy to clipboard.');
    }
  };

  const handleDownload = (format: 'txt' | 'md') => {
    if (!humanizedText) return;
    const element = document.createElement('a');
    const mime = format === 'md' ? 'text/markdown;charset=utf-8' : 'text/plain;charset=utf-8';
    const file = new Blob([humanizedText], { type: mime });
    element.href = URL.createObjectURL(file);
    element.download = `humanly-ai-${new Date().toISOString().slice(0, 10)}.${format}`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    setDownloadDropdown(false);
    toast.success(`Downloaded as .${format} file`);
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden transition-colors">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-purple-500" />
          <h3 className="font-semibold text-sm text-slate-800 dark:text-slate-200">
            Humanized Text
          </h3>
          {readability && (
            <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[11px] font-medium border border-emerald-200/50 dark:border-emerald-800/50">
              <BookOpen className="w-3 h-3" />
              {readability.gradeLabel}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-1 sm:space-x-1.5">
          {humanizedText && !loading && (
            <>
              {/* Copy Button */}
              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex items-center space-x-1 px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                  copied
                    ? 'bg-emerald-500 text-white shadow-sm'
                    : 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 dark:hover:bg-indigo-900/60'
                }`}
                title="Copy result"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? '✓ Copied!' : 'Copy'}</span>
              </button>

              {/* Download Menu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setDownloadDropdown(!downloadDropdown)}
                  className="inline-flex items-center space-x-1 px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                  title="Download options"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Download</span>
                </button>

                {downloadDropdown && (
                  <div className="absolute right-0 mt-1 w-36 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-lg p-1 z-20 animate-fade-in">
                    <button
                      type="button"
                      onClick={() => handleDownload('txt')}
                      className="w-full text-left px-3 py-1.5 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                    >
                      Download .txt
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownload('md')}
                      className="w-full text-left px-3 py-1.5 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors flex items-center justify-between"
                    >
                      <span>Download .md</span>
                      <FileCode className="w-3 h-3 text-slate-400" />
                    </button>
                  </div>
                )}
              </div>

              {/* Regenerate Button */}
              <button
                type="button"
                onClick={onRegenerate}
                disabled={!hasOriginalText}
                className="inline-flex items-center space-x-1 px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors disabled:opacity-50"
                title="Regenerate with current settings"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Regenerate</span>
              </button>

              {/* Clear Output */}
              <button
                type="button"
                onClick={onClear}
                className="inline-flex items-center space-x-1 px-2.5 py-1 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg transition-colors"
                title="Clear output"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Content / Loading Area */}
      <div className="relative flex-1 p-4 flex flex-col min-h-[320px]">
        {loading ? (
          <div className="flex-1 flex flex-col items-center justify-center py-16 space-y-4 animate-fade-in text-center">
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-xl shadow-indigo-500/25 animate-pulse">
                <Sparkles className="w-7 h-7" />
              </div>
              <div className="absolute -inset-1 rounded-2xl bg-indigo-500/20 blur-md -z-10 animate-ping" />
            </div>
            <div>
              <p className="font-semibold text-slate-800 dark:text-slate-100 text-base">
                Humanizing your text...
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs">
                Refining rhythm, removing repetitive clichés, and enhancing human flow.
              </p>
            </div>
          </div>
        ) : humanizedText ? (
          <textarea
            value={humanizedText}
            onChange={(e) => setHumanizedText(e.target.value)}
            className="w-full flex-1 resize-none bg-transparent border-0 focus:ring-0 p-0 text-slate-800 dark:text-slate-100 text-sm sm:text-base leading-relaxed outline-none"
            placeholder="Your humanized text will appear here..."
          />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center py-16 text-center text-slate-400 dark:text-slate-500">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-3">
              <Sparkles className="w-6 h-6 opacity-40" />
            </div>
            <p className="text-sm font-medium">Result appears here...</p>
            <p className="text-xs max-w-xs mt-1 text-slate-400 dark:text-slate-500">
              Paste your text on the left, choose your preferred tone and level, and click{' '}
              <strong>Humanize Text</strong>.
            </p>
          </div>
        )}
      </div>

      {/* Footer statistics */}
      <div className="flex items-center justify-between px-5 py-2.5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center space-x-3">
          <span>
            Words:{' '}
            <strong className="text-slate-700 dark:text-slate-200">
              {humanizedText ? wordCount : 0}
            </strong>
          </span>
          <span>
            Characters:{' '}
            <strong className="text-slate-700 dark:text-slate-200">
              {humanizedText ? charCount : 0}
            </strong>
          </span>
        </div>

        {readability && humanizedText && !loading && (
          <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
            Reading Ease: <strong>{readability.readingEase}/100</strong>
          </div>
        )}
      </div>
    </div>
  );
};
