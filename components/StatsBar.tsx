import React from 'react';
import { Stats } from '../types';
import { STATS } from '../constants';

const StatsBar: React.FC = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-12">
      {STATS.map((stat, index) => (
        <div 
          key={index} 
          className="bg-zinc-900 p-6 rounded-2xl text-center shadow-lg shadow-black/20 border border-zinc-800 border-b-4 border-b-amber-500 transform hover:scale-105 transition-transform duration-300"
        >
          <span className="block text-3xl md:text-4xl font-extrabold text-amber-400 mb-2">
            {stat.count}
          </span>
          <span className="text-slate-400 text-xs md:text-sm font-bold uppercase tracking-widest">
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default StatsBar;