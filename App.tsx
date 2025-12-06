import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import SearchBar from './components/SearchBar';
import CategorySection from './components/CategorySection';
import Footer from './components/Footer';
import { CATEGORIES_DATA } from './constants';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  // Filter categories and their tools based on search query
  const filteredCategories = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    
    if (!query) return CATEGORIES_DATA;

    return CATEGORIES_DATA.map(category => {
      // Check if category title matches
      const categoryTitleMatch = category.title.toLowerCase().includes(query);
      
      // Filter tools within the category
      const matchingTools = category.tools.filter(tool => {
        const nameMatch = tool.name.toLowerCase().includes(query);
        const descMatch = tool.description.toLowerCase().includes(query);
        const tagMatch = tool.tags.some(tag => tag.toLowerCase().includes(query));
        
        // If category title matches, show all tools in that category
        // Otherwise, show only matching tools
        return categoryTitleMatch || nameMatch || descMatch || tagMatch;
      });

      return {
        ...category,
        tools: matchingTools
      };
    }).filter(category => category.tools.length > 0);
  }, [searchQuery]);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1400px]">
      <Header />
      
      <StatsBar />
      
      <SearchBar 
        value={searchQuery} 
        onChange={setSearchQuery} 
      />

      <div className="space-y-6">
        {filteredCategories.length > 0 ? (
          filteredCategories.map(category => (
            <CategorySection 
              key={category.id} 
              category={category} 
              tools={category.tools}
            />
          ))
        ) : (
          <div className="text-center py-20 bg-zinc-900/50 rounded-3xl backdrop-blur-sm border border-zinc-800">
            <p className="text-2xl text-amber-500 font-bold mb-2">No tools found matching your search</p>
            <p className="text-slate-400">Try adjusting your search terms or browse our categories</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default App;