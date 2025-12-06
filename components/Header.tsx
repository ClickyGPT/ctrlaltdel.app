import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center pt-20 pb-12 px-4">
      <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight drop-shadow-lg bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200">
        🎯 ctrlaltdel.app Directory
      </h1>
      <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto font-light leading-relaxed">
        Comprehensive collection of 100+ verified AI platforms for creation, automation, and optimization
      </p>
    </header>
  );
};

export default Header;