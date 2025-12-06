import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="text-center py-12 text-slate-500 mt-16 pb-20 border-t border-zinc-900">
      <div className="mb-6">
        <span className="text-amber-500 font-bold text-2xl tracking-tight">ctrlaltdel.app</span>
      </div>
      <p className="font-medium text-lg mb-3 flex items-center justify-center gap-2 text-slate-400">
        <span>🔄</span> Updated daily with new AI tools and platforms
      </p>
      <p className="text-sm opacity-75 max-w-2xl mx-auto">
        All tools are independently verified and tested. Visit official sites for current pricing and features.
      </p>
    </footer>
  );
};

export default Footer;