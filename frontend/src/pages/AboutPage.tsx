import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Heart, Users, Target, Shield, CheckCircle2 } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center space-y-4 mb-16">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 text-xs font-semibold uppercase">
          <Sparkles className="w-3.5 h-3.5" />
          Our Mission
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          About HumanlyAI
        </h1>
        <p className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
          "AI can help you write. HumanlyAI helps make the result sound like you."
        </p>
      </div>

      <div className="prose dark:prose-invert max-w-none space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed">
        <section className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Target className="w-5 h-5 text-indigo-500" />
            Why We Built HumanlyAI
          </h2>
          <p>
            Large language models like ChatGPT, Claude, and Gemini have revolutionized content creation. However, the raw text produced by modern AI often falls into repetitive patterns, predictable sentence structures, and mechanical cliché words like <em>"delve," "tapestry," "crucial,"</em> and <em>"furthermore."</em>
          </p>
          <p>
            HumanlyAI was born to bridge this gap. We created a tool that transforms rigid, artificial-sounding text into authentic, engaging, and clear writing—while strictly preserving your original ideas and factual integrity.
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Who It's For</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Students drafting essays, researchers summarizing findings, content creators refining articles, and professionals communicating clearly without sounding like a machine.
            </p>
          </div>

          <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Our Free Philosophy</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              No subscription paywalls, no artificial limitations, and no credit cards required. Everyone deserves access to quality writing assistance.
            </p>
          </div>
        </div>

        <section className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Responsible AI & Natural Writing
          </h2>
          <p>
            We take a clear stand: HumanlyAI is not designed to guarantee bypassing AI detectors or to deceive. Instead, we focus on genuine writing craftsmanship: improving readability, varying sentence length, choosing evocative vocabulary, and maintaining an authentic personal voice.
          </p>
          <div className="pt-2">
            <Link
              to="/humanize"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-md shadow-indigo-500/20 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              Try HumanlyAI Now
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};
