import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  History as HistoryIcon,
  Search,
  Trash2,
  ExternalLink,
  Copy,
  Download,
  Calendar,
  Sparkles,
  ArrowLeft
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import { GenerationRecord } from '../types';
import { toast } from '../components/ui/Toast';
import { Modal } from '../components/ui/Modal';

export const HistoryPage: React.FC = () => {
  const { user, isGuest } = useAuth();
  const navigate = useNavigate();
  const [history, setHistory] = useState<GenerationRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<GenerationRecord | null>(null);

  useEffect(() => {
    fetchHistory();
  }, [user]);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const data = await api.getHistory(searchQuery || undefined);
      setHistory(data || []);
    } catch (err) {
      console.error('Failed to load history:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchHistory();
  };

  const handleDelete = async (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    try {
      await api.deleteHistory(id);
      setHistory((prev) => prev.filter((item) => item.id !== id));
      if (selectedRecord?.id === id) {
        setSelectedRecord(null);
      }
      toast.success('Generation deleted.');
    } catch (err) {
      toast.error('Failed to delete item.');
    }
  };

  const handleClearAll = async () => {
    if (!window.confirm('Are you sure you want to clear your entire generation history?')) {
      return;
    }
    try {
      await api.clearHistory();
      setHistory([]);
      toast.success('All history cleared.');
    } catch (err) {
      toast.error('Failed to clear history.');
    }
  };

  const handleOpenInStudio = (record: GenerationRecord) => {
    navigate('/humanize', {
      state: { text: record.original_text, tone: record.tone }
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 mb-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Dashboard
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <HistoryIcon className="w-7 h-7 text-indigo-500" />
            Generation History
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Browse, search, or reopen your previous AI text humanizations.
          </p>
        </div>

        {history.length > 0 && (
          <button
            type="button"
            onClick={handleClearAll}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 border border-rose-200 dark:border-rose-900/40 transition-colors flex items-center gap-1.5"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear All History
          </button>
        )}
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="mb-6 flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search through past original or rewritten texts..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
          />
        </div>
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-sm transition-colors"
        >
          Search
        </button>
      </form>

      {/* Guest Warning */}
      {isGuest && (
        <div className="mb-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-900 dark:text-amber-200 text-xs flex items-center justify-between gap-2">
          <span>
            You are browsing as a guest. Log in to ensure your generations are permanently backed up to the cloud.
          </span>
          <Link to="/login" className="font-semibold underline shrink-0">
            Log In
          </Link>
        </div>
      )}

      {/* History List */}
      {loading ? (
        <div className="py-20 text-center text-sm text-slate-500">
          Loading history records...
        </div>
      ) : history.length === 0 ? (
        <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center space-y-3">
          <HistoryIcon className="w-12 h-12 mx-auto text-slate-300 dark:text-slate-600" />
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
            No history found
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            {searchQuery
              ? 'No generations match your search keyword. Try another term.'
              : 'You haven’t humanized any text yet. Head to the studio to get started!'}
          </p>
          <Link
            to="/humanize"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors mt-2"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Humanize Text Now
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {history.map((record) => (
            <div
              key={record.id}
              onClick={() => setSelectedRecord(record)}
              className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 hover:border-indigo-500/40 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full font-medium bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 capitalize">
                      {record.tone}
                    </span>
                    <span className="px-2 py-0.5 rounded-full font-medium bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 capitalize">
                      {record.level}
                    </span>
                  </div>
                  <span className="text-slate-400 flex items-center gap-1 text-[11px]">
                    <Calendar className="w-3 h-3" />
                    {new Date(record.created_at).toLocaleDateString()}
                  </span>
                </div>

                <p className="text-sm font-semibold text-slate-900 dark:text-white line-clamp-3 leading-relaxed">
                  {record.humanized_text}
                </p>

                <p className="text-xs text-slate-400 line-clamp-2 italic">
                  Original: {record.original_text}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800/60 text-xs text-slate-500">
                <span>
                  Words: <strong>{record.output_word_count || record.original_word_count}</strong>
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenInStudio(record);
                    }}
                    className="p-1.5 rounded-lg text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 transition-colors"
                    title="Open in Studio"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => handleDelete(record.id, e)}
                    className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/60 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Detailed View */}
      {selectedRecord && (
        <Modal
          isOpen={Boolean(selectedRecord)}
          onClose={() => setSelectedRecord(null)}
          title="Generation Record Details"
          maxWidth="2xl"
        >
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-semibold uppercase">
                {selectedRecord.tone}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 font-semibold uppercase">
                {selectedRecord.level}
              </span>
              <span className="text-slate-400 ml-auto">
                {new Date(selectedRecord.created_at).toLocaleString()}
              </span>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <h4 className="text-xs font-bold uppercase text-slate-500">Humanized Output</h4>
                <span className="text-xs text-slate-400">
                  Words: {selectedRecord.output_word_count}
                </span>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl text-sm leading-relaxed text-slate-800 dark:text-slate-100 max-h-64 overflow-y-auto">
                {selectedRecord.humanized_text}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <h4 className="text-xs font-bold uppercase text-slate-500">Original Text</h4>
                <span className="text-xs text-slate-400">
                  Words: {selectedRecord.original_word_count}
                </span>
              </div>
              <div className="p-4 bg-slate-100 dark:bg-slate-800/50 rounded-xl text-xs leading-relaxed text-slate-600 dark:text-slate-300 max-h-40 overflow-y-auto">
                {selectedRecord.original_text}
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => handleDelete(selectedRecord.id)}
                className="inline-flex items-center gap-1.5 text-xs text-rose-500 hover:underline"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete Record
              </button>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(selectedRecord.humanized_text);
                    toast.success('Copied to clipboard!');
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-500 transition-colors flex items-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Copy Output
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleOpenInStudio(selectedRecord);
                    setSelectedRecord(null);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  Open in Studio
                </button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
