import React from 'react';
import { CategoryData, Tool } from '../types';
import ToolCard from './ToolCard';

interface CategorySectionProps {
  category: CategoryData;
  tools: Tool[];
}

const CategorySection: React.FC<CategorySectionProps> = ({ category, tools }) => {
  if (tools.length === 0) return null;

  return (
    <div className="bg-zinc-900/50 backdrop-blur-sm rounded-3xl p-8 md:p-10 mb-8 shadow-xl shadow-black/50 border border-zinc-800/50 animate-fade-in">
      <div className="flex items-center mb-8 pb-5 border-b-2 border-zinc-800">
        <span className="text-4xl mr-5 bg-zinc-800 w-16 h-16 flex items-center justify-center rounded-2xl shadow-inner border border-zinc-700">
            {category.icon}
        </span>
        <h2 className="text-2xl md:text-3xl font-bold text-slate-200">
            {category.title}
        </h2>
        <span className="ml-auto bg-amber-500 text-black py-2 px-4 rounded-full font-bold text-sm shadow-md shadow-amber-500/20">
          {tools.length} Tools
        </span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
        {tools.map((tool, index) => (
          <ToolCard key={`${tool.name}-${index}`} tool={tool} />
        ))}
      </div>
    </div>
  );
};

export default CategorySection;