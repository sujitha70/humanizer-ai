import React from 'react';
import { FileText, CheckCircle2 } from 'lucide-react';

export const TermsPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center space-y-3 mb-12">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Terms of Service
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Last updated: September 2, 2026
        </p>
      </div>

      <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-3xl p-8 sm:p-10 shadow-sm space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">1. Acceptance of Terms</h2>
          <p>
            By accessing or using HumanlyAI, you agree to comply with and be bound by these Terms of Service.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">2. Free Usage & Service Provision</h2>
          <p>
            HumanlyAI is provided as a free AI text rewriting and humanization utility. We strive for high availability and uptime, but provide the service on an "as is" and "as available" basis.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">3. Acceptable Use</h2>
          <p>
            You agree not to use the service to process harmful, abusive, defamatory, infringing, or illegal material. Users are solely responsible for reviewing and verifying the accuracy and appropriateness of any generated text.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">4. No Detection Bypass Guarantees</h2>
          <p>
            HumanlyAI does not guarantee that rewritten text will bypass AI detection algorithms or third-party classifiers. The service is intended for writing enhancement, clarity, and personal expression.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">5. Modifications</h2>
          <p>
            We may update these terms occasionally to reflect product updates or legal compliance. Continued use of HumanlyAI signifies acceptance of any modified terms.
          </p>
        </section>
      </div>
    </div>
  );
};
