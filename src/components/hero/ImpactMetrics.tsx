import React from 'react';
import { GitPullRequest, ArrowUpRight, Award } from 'lucide-react';

export const ImpactMetrics: React.FC = () => {
  const metrics = [
    { value: '500+', label: 'LEETCODE SOLVED', sub: 'Graphs, DP & Advanced DSA' },
    { value: '3', label: 'ENTERPRISE INTERNSHIPS', sub: 'Visa, Atlys & NPST' },
    { value: '75%', label: 'EFFORT REDUCTION', sub: 'ReAct Agent Data Ingestion' },
    { value: '40%', label: 'LATENCY CUT', sub: 'vLLM Model Serving Optimization' },
    { value: '65%', label: 'QUERY RESOLUTION', sub: 'TimePay Banking RAG System' },
    { value: '5,000+', label: 'DAILY INTERACTIONS', sub: 'High-Concurrency Microservices' },
  ];

  return (
    <section className="py-12 border-b border-[var(--border-color)] bg-[var(--bg-color)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8">
          {metrics.map((m, i) => (
            <div key={i} className="flex flex-col border-l border-[var(--border-color)] pl-4">
              <span className="font-display font-black text-3xl sm:text-4xl text-[var(--text-color)] tracking-tight">
                {m.value}
              </span>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-color)] mt-1">
                {m.label}
              </span>
              <span className="font-mono text-[10px] text-[var(--text-gray-color)] tracking-tight mt-0.5">
                {m.sub}
              </span>
            </div>
          ))}
        </div>

        {/* Open-Source & System Design Highlight Bar */}
        <div className="rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] px-5 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-mono text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
              <GitPullRequest className="w-3.5 h-3.5" />
              <span>MERGED OSS PR #550</span>
            </span>
            <span className="text-[var(--text-color)] font-semibold">
              AetherGrid Distributed AI Orchestrator
            </span>
            <span className="text-[var(--text-gray-color)] hidden lg:inline">
              — Fixed missing <code className="text-[var(--text-color)]">JobCancelled</code> event emission in <code className="text-[var(--text-color)]">RecoverOfflineNodeService</code> per ADR 0031
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <span className="inline-flex items-center gap-1.5 text-[11px] text-[var(--text-gray-color)] uppercase tracking-wider">
              <Award className="w-3.5 h-3.5 text-amber-500" />
              <span>System Design (HLD & LLD)</span>
            </span>
            <a
              href="https://github.com/wycliffRotich-dev/aethergrid/pull/550"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[var(--text-color)] text-[var(--text-color)] hover:bg-[var(--text-color)] hover:text-[var(--bg-color)] text-[11px] font-semibold uppercase tracking-wider transition-colors"
            >
              <span>INSPECT PR #550</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
