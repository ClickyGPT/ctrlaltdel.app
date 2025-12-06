import React from 'react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
  return (
    <div className="bg-zinc-900 p-2 rounded-2xl mb-12 shadow-xl shadow-black/30 mx-auto max-w-4xl transform hover:scale-[1.01] transition-transform duration-300 border border-zinc-800">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </div>
        <input
          type="text"
          className="block w-full pl-12 pr-4 py-4 text-lg text-slate-200 bg-transparent border-2 border-transparent rounded-xl focus:outline-none focus:bg-zinc-950 focus:border-amber-500 transition-all placeholder-zinc-600"
          placeholder="🔍 Search tools by name, category, or use case..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  );
};

export default SearchBar;