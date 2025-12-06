import React from 'react';
import { Tool } from '../types';

interface ToolCardProps {
  tool: Tool;
}

const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  return (
    <a 
      href={tool.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group border-2 border-zinc-800 rounded-xl p-6 transition-all duration-300 cursor-pointer bg-zinc-900 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40 hover:border-amber-500 flex flex-col h-full block"
    >
      <div className="flex items-center mb-4">
        <div className="w-12 h-12 rounded-lg mr-4 bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-black font-bold text-xl shadow-md group-hover:to-amber-300 transition-colors">
          {tool.logo}
        </div>
        <h3 className="text-xl font-bold text-slate-100 group-hover:text-amber-400 transition-colors">{tool.name}</h3>
      </div>
      
      <p className="text-slate-400 text-sm mb-5 leading-relaxed flex-grow">
        {tool.description}
      </p>
      
      <div className="flex flex-wrap gap-2 mt-auto">
        {tool.featuredBadge && (
          <span className="bg-gradient-to-r from-amber-400 to-yellow-300 text-black px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">
            {tool.featuredBadge}
          </span>
        )}
        {tool.tags.map((tag, index) => (
          <span 
            key={index}
            className="bg-zinc-800 text-amber-400 px-3 py-1 rounded-full text-xs font-medium border border-zinc-700 group-hover:border-amber-500/30 transition-colors"
          >
            {tag}
          </span>
        ))}
      </div>
    </a>
  );
};

export default ToolCard;