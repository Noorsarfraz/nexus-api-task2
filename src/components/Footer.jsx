import React from 'react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 text-xs font-sans relative w-full pt-16 pb-0 border-t border-slate-900">
      {/* Top Subtle Purple Border */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-primary/40 to-transparent"></div>

      {/* Ambient background glow */}
      <div className="absolute bottom-0 right-10 w-72 h-72 bg-brand-primary/5 blur-[120px] pointer-events-none"></div>

      {/* 12-Column Grid Layout Structure */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6 items-start pb-12 relative z-10">
        
        {/* Column 1: Brand Info (Spans 5 Columns) */}
        <div className="md:col-span-5 space-y-6">
          <div className="flex items-center gap-2 text-white font-semibold text-sm tracking-wide font-mono">
            <span className="w-2 h-2 rounded-full bg-brand-primary shadow-[0_0_10px_rgba(99,102,241,1)]"></span>
            NexusAI Nodes
          </div>
          <p className="text-slate-500 text-[11px] sm:text-xs leading-relaxed max-w-sm">
            Architecting high-performance, low-latency data pipelines and telemetry clusters for next-generation enterprise ecosystems natively.
          </p>
          
          {/* Professional Contact / Email info */}
          <div className="text-[11px] font-mono text-slate-400 flex items-center gap-2">
            <span className="text-slate-500">Inquiries:</span>
            <a href="mailto:support@nexusai-nodes.io" className="text-brand-primary hover:underline transition-colors">
              support@nexusai-nodes.io
            </a>
          </div>

          {/* Action Icons (GitHub & Vercel) */}
          <div className="flex items-center gap-3 pt-1">
            {/* GitHub */}
            <a href="https://github.com" target="_blank" rel="noreferrer" title="GitHub Repository" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-brand-primary/50 transition-all">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            </a>
            
            {/* Vercel Deployment Link / Icon */}
            <a href="https://vercel.com" target="_blank" rel="noreferrer" title="Vercel Deployment" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-brand-primary/50 transition-all">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M24 22.525H0l12-21.05 12 21.05z"/></svg>
            </a>
          </div>

          
        </div>

        {/* Right Section Links (Spans 7 Columns - Optimized Grid for Mobile & Laptop) */}
        <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 md:pl-6 w-full">
          
          {/* Column 2: Architecture */}
          <div className="space-y-3.5">
            <div className="text-slate-200 font-medium uppercase tracking-wider text-[10px]">Architecture</div>
            <ul className="space-y-2.5 text-[11px] sm:text-xs font-sans text-slate-400">
               <li><a href="#benchmarks" className="hover:text-white transition-colors block">Core Nodes</a></li>
              <li><a href="#benchmarks" className="hover:text-white transition-colors block">Sub-14ms Benchmarks</a></li>
              <li><a href="#telemetry" className="hover:text-slate-300 transition-colors block">Telemetry Engine</a></li>
            </ul>
          </div>

          {/* Column 3: Protocols */}
          <div className="space-y-3.5">
            <div className="text-slate-200 font-medium uppercase tracking-wider text-[10px]">Protocols</div>
            <ul className="space-y-2.5 text-[11px] sm:text-xs font-sans text-slate-400">
              <li className="text-slate-500">TLS 1.3 Secure</li>
              <li className="text-slate-500">GraphQL Webhooks</li>
              <li className="text-slate-500">Vector Isolation</li>
            </ul>
          </div>

          {/* Column 4: System Status Card */}
          <div className="space-y-3.5 col-span-2 sm:col-span-1">
            <div className="text-slate-200 font-medium uppercase tracking-wider text-[10px]">System Status</div>
            <div className="px-4 py-3 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-between text-[11px] text-slate-400 w-full max-w-[240px]">
              <span className="font-sans">Uptime</span>
              <span className="text-emerald-400 font-semibold tracking-wider font-mono">99.99%</span>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Accent Ribbon Strip */}
      <div className="w-full bg-slate-900 border-t border-slate-800 py-3 text-center text-[10px] sm:text-xs text-slate-300 font-medium tracking-wide flex flex-col sm:flex-row items-center justify-between px-6 lg:px-12">
        <div>&lt;/&gt; NexusAI Nodes Ltd. All rights reserved.</div>
        <div className="flex items-center gap-1.5 text-slate-400 mt-2 sm:mt-0">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Continuous Deployment Active</span>
        </div>
      </div>
    </footer>
  );
}