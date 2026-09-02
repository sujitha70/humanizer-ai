import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  FileText,
  Clock,
  Trash2,
  ExternalLink,
  History as HistoryIcon,
  BarChart2,
  ArrowRight,
  UserCheck
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import { GenerationRecord, UserStats } from '../types';
import { toast } from '../components/ui/Toast';
import { Modal } from '../components/ui/Modal';

export const DashboardPage: React.FC = () => {
  const { user, isGuest } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<UserStats>({ total_generations: 0, total_words_processed: 0 });
  const [recentGenerations, setRecentGenerations] = useState<GenerationRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRecord, setSelectedRecord] = useState<GenerationRecord | null>(null);

  useEffect(() => {
    if (user && !isGuest) {
      fetchDashboardData();
    } else {
      setLoading(false);
    }
  }, [user, isGuest]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsData, historyData] = await Promise.all([
        api.getStats().catch(() => ({ total_generations: 0, total_words_processed: 0 })),
        api.getHistory(undefined, 5).catch(() => [])
      ]);

      setStats(statsData);
      setRecentGenerations(historyData);
    } catch (err) {
      console.error('Failed to load dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await api.deleteHistory(id);
      setRecentGenerations((prev) => prev.filter((item) => item.id !== id));
      setStats((prev) => ({
        ...prev,
        total_generations: Math.max(0, prev.total_generations - 1)
      }));
      toast.success('Generation removed from history');
    } catch (err) {
      toast.error('Failed to delete record');
    }
  };

  const handleOpenInEditor = (record: GenerationRecord) => {
    navigate('/humanize', { state: { text: record.original_text, tone: record.tone } });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-200 text-xs font-medium border border-indigo-500/30">
            <UserCheck className="w-3.5 h-3.5" />
            {isGuest ? 'Guest Explorer' : 'Free Member'}
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Welcome back{user?.user_metadata?.full_name ? `, ${user.user_metadata.full_name}` : ''}!
          </h1>
          <p className="text-sm text-indigo-200 max-w-lg">
            Make your AI text sound natural, authentic, and human with zero limitations.
          </p>
        </div>

        <Link
          to="/humanize"
          className="px-6 py-3.5 rounded-2xl bg-white text-indigo-950 font-bold text-sm shadow-lg hover:bg-slate-100 hover:scale-105 transition-all flex items-center gap-2 shrink-0"
        >
          <Sparkles className="w-4 h-4 text-indigo-600" />
          <span>✨ Humanize New Text</span>
        </Link>
      </div>

      {/* Guest Mode Notice */}
      {isGuest && (
        <div className="mb-8 p-5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-indigo-900 dark:text-indigo-200">
              Save Your Generation History
            </h3>
            <p className="text-xs text-indigo-700 dark:text-indigo-400 mt-0.5">
              You are currently browsing as a guest. Create a free account to permanently save your generation history and access previous rewrites anytime.
            </p>
          </div>
          <Link
            to="/signup"
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-500 transition-colors shrink-0"
          >
            Create Free Account
          </Link>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <div className="bg-white dark:bg-[#111827] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
              Total Generations
            </span>
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-slate-900 dark:text-white">
            {stats.total_generations}
          </p>
          <span className="text-xs text-slate-500 dark:text-slate-400 mt-1 block">
            Rewrites performed
          </span>
        </div>

        <div className="bg-white dark:bg-[#111827] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
              Words Processed
            </span>
            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-slate-900 dark:text-white">
            {stats.total_words_processed.toLocaleString()}
          </p>
          <span className="text-xs text-slate-500 dark:text-slate-400 mt-1 block">
            Words made human
          </span>
        </div>

        <div className="bg-white dark:bg-[#111827] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
              Plan Status
            </span>
            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
              <BarChart2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
            Free Forever
          </p>
          <span className="text-xs text-slate-500 dark:text-slate-400 mt-1 block">
            100% Free Core Features
          </span>
        </div>
      </div>

      {/* Recent History Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-indigo-500" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Recent Humanizations
            </h2>
          </div>
          <Link
            to="/history"
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
          >
            <span>View All History</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12 text-sm text-slate-500">
            Loading recent activity...
          </div>
        ) : recentGenerations.length === 0 ? (
          <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-10 text-center space-y-3">
            <HistoryIcon className="w-10 h-10 mx-auto text-slate-300 dark:text-slate-600" />
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              No recent generations yet
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
              Start rewriting AI text into clear, natural phrasing. Your saved generations will appear right here.
            </p>
            <Link
              to="/humanize"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Start Humanizing
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {recentGenerations.map((gen) => (
              <div
                key={gen.id}
                onClick={() => setSelectedRecord(gen)}
                className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 hover:border-indigo-500/50 hover:shadow-md transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 capitalize">
                      {gen.tone}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 capitalize">
                      {gen.level}
                    </span>
                    <span className="text-xs text-slate-400">
                      {new Date(gen.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm text-slate-800 dark:text-slate-200 line-clamp-2 font-medium">
                    {gen.humanized_text}
                  </p>
                  <p className="text-xs text-slate-400 line-clamp-1 italic">
                    Original: {gen.original_text}
                  </p>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenInEditor(gen);
                    }}
                    className="p-2 rounded-xl text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition-colors"
                    title="Open in Humanizer Editor"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => handleDelete(gen.id, e)}
                    className="p-2 rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors"
                    title="Delete generation"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Details Modal */}
      {selectedRecord && (
        <Modal
          isOpen={Boolean(selectedRecord)}
          onClose={() => setSelectedRecord(null)}
          title="Generation Details"
          maxWidth="2xl"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs">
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
              <h4 className="text-xs font-bold uppercase text-slate-500 mb-1">Humanized Result</h4>
              <div className="p-3.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-sm leading-relaxed text-slate-800 dark:text-slate-100 max-h-60 overflow-y-auto">
                {selectedRecord.humanized_text}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase text-slate-500 mb-1">Original Text</h4>
              <div className="p-3.5 bg-slate-100 dark:bg-slate-800/50 rounded-xl text-xs leading-relaxed text-slate-600 dark:text-slate-300 max-h-40 overflow-y-auto">
                {selectedRecord.original_text}
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(selectedRecord.humanized_text);
                  toast.success('Copied to clipboard');
                }}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-500 transition-colors"
              >
                Copy Text
              </button>
              <button
                type="button"
                onClick={() => {
                  handleOpenInEditor(selectedRecord);
                  setSelectedRecord(null);
                }}
                className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Open in Studio
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
