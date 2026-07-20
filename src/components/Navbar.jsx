import React, { useState } from 'react';
import Button from './Button';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[92%] max-w-7xl z-50 glass-panel rounded-2xl shadow-2xl transition-all duration-300">
      <div className="px-6 h-16 flex items-center justify-between">
        {/* Brand Identity */}
        <div className="text-lg font-black tracking-tight text-white flex items-center gap-2">
          <div className="w-5 h-5 rounded-lg bg-gradient-to-br from-brand-primary to-violet-500 flex items-center justify-center shadow-lg shadow-brand-primary/30">
            <span className="text-[10px] text-white">N</span>
          </div>
          Nexus<span className="text-brand-primary">AI</span>
        </div>

        {/* Structural Desktop Menu Layout */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
          <a href="#features" className="hover:text-white transition-colors duration-200">System Features</a>
          <a href="#metrics" className="hover:text-white transition-colors duration-200">Live Analytics</a>
          <a href="#pricing" className="hover:text-white transition-colors duration-200">Pricing Matrix</a>
        </div>
        
        <div className="hidden md:block">
          <Button variant="secondary" className="px-4 py-2 text-xs">Access Terminal</Button>
        </div>

        {/* Mobile Navbar State Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-1 text-slate-400 hover:text-white transition-colors cursor-pointer">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown Panel */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full glass-panel rounded-2xl p-6 flex flex-col gap-4 shadow-2xl border border-slate-800">
          <a href="#features" onClick={() => setIsOpen(false)} className="text-slate-300 hover:text-white py-2 font-medium border-b border-slate-900">System Features</a>
          <a href="#metrics" onClick={() => setIsOpen(false)} className="text-slate-300 hover:text-white py-2 font-medium border-b border-slate-900">Live Analytics</a>
          <a href="#pricing" onClick={() => setIsOpen(false)} className="text-slate-300 hover:text-white py-2 font-medium border-b border-slate-900">Pricing Matrix</a>
          <Button variant="secondary" className="w-full mt-2">Access Terminal</Button>
        </div>
      )}
    </nav>
  );
}