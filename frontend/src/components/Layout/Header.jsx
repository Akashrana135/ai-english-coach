import React from 'react';

const Header = () => (
  <header className="p-6 border-b border-gray-800 backdrop-blur-xl sticky top-0 z-50 flex justify-between items-center bg-[#0a0a0c]/80">
    <div className="flex items-center gap-3">
      <div className="relative">
        <div className="w-3 h-3 bg-cyan-500 rounded-full animate-pulse" />
        <div className="absolute inset-0 w-3 h-3 bg-cyan-400 rounded-full blur-sm" />
      </div>
      <h1 className="text-xl font-bold tracking-tighter bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
        LEXICON AI
      </h1>
    </div>
    <div className="flex items-center gap-4">
      <span className="hidden sm:inline text-xs text-gray-500 font-mono tracking-widest uppercase">System Status: Online</span>
      <div className="h-8 w-8 rounded-full border border-gray-700 bg-gray-900 flex items-center justify-center text-[10px] font-bold text-cyan-500">
        EN
      </div>
    </div>
  </header>
);

export default Header;