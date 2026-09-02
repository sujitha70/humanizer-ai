import React from 'react';
import { ShieldCheck, Database, Lock, Eye, Trash2 } from 'lucide-react';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center space-y-3 mb-12">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Last updated: September 2, 2026
        </p>
      </div>

      <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-3xl p-8 sm:p-10 shadow-sm space-y-8 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-indigo-500" />
            1. Overview & Transparency
          </h2>
          <p>
            At HumanlyAI, we respect your privacy. This policy outlines how information is collected, processed, and protected when you use our web application.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Database className="w-5 h-5 text-purple-500" />
            2. Data We Collect
          </h2>
          <ul className="list-disc list-inside space-y-1.5 pl-2">
            <li>
              <strong>Account Information:</strong> If you choose to register, we store your email address and authentication credentials securely via Supabase Auth.
            </li>
            <li>
              <strong>Generation History:</strong> For logged-in users, original text inputs and humanized outputs are stored so you can review, search, and reopen previous rewrites.
            </li>
            <li>
              <strong>Guest Usage:</strong> If you use HumanlyAI without signing in, your text inputs are not permanently linked to any user identity.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Eye className="w-5 h-5 text-blue-500" />
            3. AI Processing & Third-Party Services
          </h2>
          <p>
            When you submit text for humanization, it is transmitted over an encrypted HTTPS connection to our backend server and processed via the Google Gemini API to generate the rewritten text according to your selected tone and level.
          </p>
          <p>
            We do not sell, rent, or trade your submitted text to third parties.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Trash2 className="w-5 h-5 text-rose-500" />
            4. User Control & Data Deletion
          </h2>
          <p>
            You have full ownership of your data:
          </p>
          <ul className="list-disc list-inside space-y-1.5 pl-2">
            <li>You can delete individual generations from your history at any time.</li>
            <li>You can clear your entire history with one click from the Generation History page.</li>
            <li>You can request complete account deletion at any time.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Lock className="w-5 h-5 text-emerald-500" />
            5. Security
          </h2>
          <p>
            We apply security best practices including Row Level Security (RLS) policies on database tables, backend rate-limiting, and strict environment variable protection to ensure API keys are never exposed to browser clients.
          </p>
        </section>
      </div>
    </div>
  );
};
