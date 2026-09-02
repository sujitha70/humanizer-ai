import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Copy,
  Download,
  Sliders,
  Feather,
  Zap,
  Check,
  HelpCircle,
  ChevronDown
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const FAQS = [
    {
      q: 'Is HumanlyAI really 100% free?',
      a: 'Yes! All core features including all 8 writing tones, humanization levels, copy, download, and history saving are completely free without any subscriptions or credit card requirements.'
    },
    {
      q: 'Does HumanlyAI preserve the original meaning of my text?',
      a: 'Absolutely. Our system prompts and editorial logic are engineered to preserve factual claims, technical terms, and core ideas while transforming stiff, repetitive robotic phrasing into natural, varied human flow.'
    },
    {
      q: 'Do I need to sign up to use the humanizer?',
      a: 'No! You can use the humanizer immediately as a guest. Signing up with a free account allows you to save and access your generation history and dashboard.'
    },
    {
      q: 'Does this guarantee bypassing AI detectors?',
      a: 'We do not claim 100% bypass of AI detection systems. Instead, HumanlyAI is engineered to make AI-assisted writing genuinely more readable, organic, articulate, and personalized.'
    }
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="gradient-glow w-[500px] h-[500px] bg-indigo-500 top-10 left-1/2 -translate-x-1/2" />
      <div className="gradient-glow w-[400px] h-[400px] bg-purple-500 top-96 right-10" />

      {/* ================= HERO SECTION ================= */}
      <section className="relative pt-12 pb-20 sm:pt-20 sm:pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-semibold tracking-wide uppercase shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              100% Free AI Text Humanizer
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15]">
              Make AI Text Sound{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
                Naturally Yours.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed mx-auto lg:mx-0">
              Turn robotic AI-generated writing into clear, natural, and personalized text in seconds
              while strictly keeping your original meaning.
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                to="/humanize"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl text-base font-bold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/35 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5 text-amber-300" />
                <span>✨ Humanize Text</span>
              </Link>
              <a
                href="#how-it-works"
                className="w-full sm:w-auto px-7 py-4 rounded-2xl text-base font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 transition-colors flex items-center justify-center gap-2"
              >
                <span>How It Works</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Trust Pills */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                No credit card needed
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                8 Writing Tones
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Preserves factual meaning
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Visual Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-gradient-to-tr from-indigo-500/10 via-purple-500/10 to-pink-500/10 p-2 sm:p-4 border border-indigo-100 dark:border-slate-800 shadow-2xl backdrop-blur-sm">
              <div className="bg-white dark:bg-[#111827] rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
                {/* Visual Header */}
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                    Live Rewrite Preview
                  </span>
                </div>

                {/* Robotic AI Before */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-rose-500">
                    Before (Robotic AI Draft)
                  </span>
                  <p className="text-xs text-slate-500 dark:text-slate-400 bg-rose-50/50 dark:bg-rose-950/20 p-3 rounded-xl border border-rose-100 dark:border-rose-900/30 leading-relaxed italic">
                    "Furthermore, in today's fast-paced world, it is crucial to remember that AI
                    facilitates a tapestry of opportunities and demonstrates paramount efficiency."
                  </p>
                </div>

                {/* Arrow indicator */}
                <div className="flex justify-center -my-1">
                  <div className="p-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </div>

                {/* Humanly Natural After */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    After (HumanlyAI Natural Flow)
                  </span>
                  <p className="text-xs text-slate-800 dark:text-slate-200 bg-emerald-50/50 dark:bg-emerald-950/20 p-3 rounded-xl border border-emerald-100 dark:border-emerald-900/30 leading-relaxed font-medium">
                    "Today, AI opens genuine opportunities and helps teams get work done faster
                    without the typical roadblocks."
                  </p>
                </div>

                {/* Quick Interactive Prompt */}
                <div className="pt-2 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800">
                  <span>Tone: Natural</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                    Meaning Preserved 100%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURES SECTION ================= */}
      <section id="features" className="py-20 bg-slate-50/70 dark:bg-[#0B0F19]/70 border-y border-slate-200/80 dark:border-slate-800/80 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-2">
              Features
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Everything You Need for Natural Writing
            </p>
            <p className="text-base text-slate-600 dark:text-slate-400 mt-3">
              Crafted specifically to eliminate robotic clichés, improve rhythm, and reflect your authentic voice.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="bg-white dark:bg-[#111827] rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-500/50 transition-all hover:shadow-md">
              <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Natural Rewriting
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Make AI-generated text sound like it was written by a thoughtful human writer with organic sentence variations.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white dark:bg-[#111827] rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-500/50 transition-all hover:shadow-md">
              <div className="w-11 h-11 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4">
                <Sliders className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Tone Control
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Choose from 8 distinct writing styles including Natural, Casual, Professional, Academic, Friendly, and Storytelling.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white dark:bg-[#111827] rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-500/50 transition-all hover:shadow-md">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Meaning Preservation
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Keep the original core ideas, factual statements, and technical terms intact without hallucinating new information.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white dark:bg-[#111827] rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-500/50 transition-all hover:shadow-md">
              <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                <Feather className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Smart Rewriting
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Select between Light, Medium, and Strong humanization levels to control the degree of structural transformation.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white dark:bg-[#111827] rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-500/50 transition-all hover:shadow-md">
              <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4">
                <Copy className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                One-Click Copy & Download
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Instant clipboard copy and .txt download make it frictionless to insert humanized text straight into your work.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white dark:bg-[#111827] rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-500/50 transition-all hover:shadow-md">
              <div className="w-11 h-11 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-4">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Free to Use
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                All core features are available without any paywalls, forced subscriptions, or upgrade buttons.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section id="how-it-works" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-2">
            How It Works
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Humanize in Three Simple Steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="relative bg-white dark:bg-[#111827] rounded-2xl p-8 border border-slate-200 dark:border-slate-800 text-center space-y-3">
            <span className="text-4xl font-black text-indigo-600/30 dark:text-indigo-400/20">
              01
            </span>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Paste</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Paste your AI-generated text from ChatGPT, Claude, or any LLM into the original editor.
            </p>
          </div>

          {/* Step 2 */}
          <div className="relative bg-white dark:bg-[#111827] rounded-2xl p-8 border border-slate-200 dark:border-slate-800 text-center space-y-3">
            <span className="text-4xl font-black text-purple-600/30 dark:text-purple-400/20">
              02
            </span>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Customize</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Select your desired tone (e.g. Casual, Professional, Academic) and humanization level.
            </p>
          </div>

          {/* Step 3 */}
          <div className="relative bg-white dark:bg-[#111827] rounded-2xl p-8 border border-slate-200 dark:border-slate-800 text-center space-y-3">
            <span className="text-4xl font-black text-emerald-600/30 dark:text-emerald-400/20">
              03
            </span>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Humanize</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Click Humanize and instantly receive natural, clear, human-sounding text ready to use.
            </p>
          </div>
        </div>
      </section>

      {/* ================= FREE FOREVER SECTION ================= */}
      <section className="py-16 bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-950 text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider border border-indigo-500/30">
              Open & Accessible Writing
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Powerful AI Writing Tools. Completely Free.
            </h2>
            <p className="text-base sm:text-lg text-indigo-200 max-w-2xl mx-auto">
              We believe great writing tools should be accessible to students, educators, and creators without hidden costs or paywalls.
            </p>
          </div>

          {/* Checklist */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-2xl mx-auto text-left text-sm">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>No subscriptions</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>No payment required</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>No premium plans</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>8 Writing Tones</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>Copy and download</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>Generation history</span>
            </div>
          </div>

          <div className="pt-4">
            <Link
              to="/humanize"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-bold bg-white text-indigo-950 hover:bg-slate-100 shadow-xl transition-all hover:scale-105"
            >
              <Sparkles className="w-5 h-5 text-indigo-600" />
              Start Humanizing Now — It's Free
            </Link>
          </div>
        </div>
      </section>

      {/* ================= FAQ SECTION ================= */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-2">
            Got Questions?
          </h2>
          <p className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Frequently Asked Questions
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden transition-colors"
            >
              <button
                type="button"
                onClick={() => toggleFaq(idx)}
                className="w-full flex items-center justify-between p-5 text-left font-semibold text-slate-900 dark:text-white"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 transition-transform ${
                    activeFaq === idx ? 'rotate-180 text-indigo-600 dark:text-indigo-400' : ''
                  }`}
                />
              </button>
              {activeFaq === idx && (
                <div className="px-5 pb-5 text-sm text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800/60 pt-4 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ================= BOTTOM CTA ================= */}
      <section className="py-16 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 dark:from-indigo-950/30 dark:via-purple-950/30 dark:to-slate-900 border border-indigo-100 dark:border-indigo-900/40 space-y-4">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Ready to Make AI Text Sound Human?
          </h2>
          <p className="text-slate-600 dark:text-slate-300 max-w-xl mx-auto text-sm sm:text-base">
            No signup required to try. Test your drafts right now with our free AI humanizer.
          </p>
          <div className="pt-2">
            <Link
              to="/humanize"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-xl shadow-indigo-500/25 transition-all"
            >
              <Sparkles className="w-5 h-5 text-amber-300" />
              Open Humanizer Studio
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
