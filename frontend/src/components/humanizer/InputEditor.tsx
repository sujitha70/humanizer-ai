import React, { useState, useRef } from 'react';
import { Trash2, FileText, Clipboard, Upload, X, AlertCircle } from 'lucide-react';
import { toast } from '../ui/Toast';

interface InputEditorProps {
  text: string;
  setText: (text: string) => void;
  wordCount: number;
  charCount: number;
  maxChars?: number;
  onClear: () => void;
  onLoadSample: (sampleText: string) => void;
  disabled?: boolean;
}

const SAMPLE_TEXTS = [
  {
    title: 'Essay Draft',
    content:
      'In conclusion, it is important to note that the implementation of artificial intelligence facilitates substantial improvements across numerous modern industries. Furthermore, the comprehensive understanding of machine learning algorithms is imperative for modern professionals in today’s fast-paced world.'
  },
  {
    title: 'Business Email',
    content:
      'I am writing this communication to respectfully inquire regarding the status of the aforementioned project deliverables. Additionally, please find attached the comprehensive metrics which clearly demonstrate our collaborative alignment with organizational benchmarks.'
  },
  {
    title: 'Blog Article',
    content:
      'Delving into the intricate tapestry of modern technology reveals a plethora of opportunities for forward-thinking individuals. It is crucial to remember that continuous adaptation serves as a testament to organizational resilience.'
  }
];

export const InputEditor: React.FC<InputEditorProps> = ({
  text,
  setText,
  wordCount,
  charCount,
  maxChars = 15000,
  onClear,
  onLoadSample,
  disabled = false
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isApproachingLimit = charCount > maxChars * 0.85;
  const isOverLimit = charCount > maxChars;

  const handlePasteFromClipboard = async () => {
    try {
      const clipboardText = await navigator.clipboard.readText();
      if (clipboardText) {
        setText(clipboardText);
        setUploadedFileName(null);
        toast.success('Pasted from clipboard');
      }
    } catch (e) {
      toast.error('Clipboard access not permitted');
    }
  };

  const processFile = (file: File) => {
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error('File size exceeds 2MB limit.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result;
      if (typeof content === 'string') {
        setText(content);
        setUploadedFileName(file.name);
        toast.success(`Loaded "${file.name}"`);
      }
    };
    reader.onerror = () => {
      toast.error('Failed to read file.');
    };

    reader.readAsText(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
    // reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;

    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleClear = () => {
    onClear();
    setUploadedFileName(null);
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`flex flex-col h-full bg-white dark:bg-[#111827] border rounded-2xl shadow-sm overflow-hidden transition-all ${
        isDragging
          ? 'border-indigo-500 ring-2 ring-indigo-500/20 bg-indigo-50/20'
          : 'border-slate-200 dark:border-slate-800'
      }`}
    >
      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".txt,.md,.text"
        className="hidden"
      />

      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
        <div className="flex items-center space-x-2">
          <FileText className="w-4 h-4 text-indigo-500" />
          <h3 className="font-semibold text-sm text-slate-800 dark:text-slate-200">
            Original Text
          </h3>
          {uploadedFileName && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[11px] font-medium">
              <span>{uploadedFileName}</span>
              <button
                type="button"
                onClick={() => setUploadedFileName(null)}
                className="hover:text-rose-500"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
        </div>

        <div className="flex items-center space-x-1.5">
          {/* File Upload Button */}
          <button
            type="button"
            disabled={disabled}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center space-x-1 px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            title="Upload .txt or .md file"
          >
            <Upload className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Upload File</span>
          </button>

          {/* Paste Button */}
          <button
            type="button"
            disabled={disabled}
            onClick={handlePasteFromClipboard}
            className="inline-flex items-center space-x-1 px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            title="Paste from clipboard"
          >
            <Clipboard className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Paste</span>
          </button>

          {/* Clear Button */}
          {text && (
            <button
              type="button"
              onClick={handleClear}
              disabled={disabled}
              className="inline-flex items-center space-x-1 px-2.5 py-1 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg transition-colors"
              title="Clear input"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* Textarea Area */}
      <div className="relative flex-1 p-4 flex flex-col min-h-[320px]">
        {isDragging ? (
          <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-indigo-400 rounded-xl bg-indigo-50/40 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 p-8 text-center animate-fade-in">
            <Upload className="w-10 h-10 mb-2 animate-bounce" />
            <p className="font-semibold text-sm">Drop your document here</p>
            <p className="text-xs text-slate-500 mt-1">Supports .txt and .md files</p>
          </div>
        ) : (
          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (uploadedFileName) setUploadedFileName(null);
            }}
            disabled={disabled}
            placeholder="Paste your AI-generated text here, or drag & drop a .txt or .md file..."
            className="w-full flex-1 resize-none bg-transparent border-0 focus:ring-0 p-0 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm sm:text-base leading-relaxed outline-none"
          />
        )}

        {/* Empty state sample text helper */}
        {!text && !isDragging && (
          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-2 font-medium">
              Or load a sample draft to test:
            </p>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_TEXTS.map((sample, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onLoadSample(sample.content)}
                  className="px-2.5 py-1 text-xs bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg border border-slate-200 dark:border-slate-700 transition-colors"
                >
                  {sample.title}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer statistics */}
      <div className="flex items-center justify-between px-5 py-2.5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center space-x-3">
          <span>
            Words: <strong className="text-slate-700 dark:text-slate-200">{wordCount}</strong>
          </span>
          <span>
            Characters:{' '}
            <strong className={`${isOverLimit ? 'text-rose-500' : 'text-slate-700 dark:text-slate-200'}`}>
              {charCount}
            </strong>{' '}
            / {maxChars.toLocaleString()}
          </span>
        </div>

        {isApproachingLimit && (
          <div className="flex items-center space-x-1 text-amber-500">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Approaching limit</span>
          </div>
        )}
      </div>
    </div>
  );
};
