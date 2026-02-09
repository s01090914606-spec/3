import React, { useState } from 'react';
import { Ingredient } from '../types';

interface IngredientViewProps {
  ingredients: Ingredient[];
  toggleIngredient: (id: string) => void;
  onGoToRecipes: () => void;
}

const IngredientView: React.FC<IngredientViewProps> = ({ ingredients, toggleIngredient, onGoToRecipes }) => {
  const [activeCategory, setActiveCategory] = useState<string>('全部 All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const CATEGORIES = [
    { label: '全部 All', key: 'all' },
    { label: '蔬菜 Veggies', key: 'vegetable' },
    { label: '肉禽 Meat', key: 'meat' },
    { label: '海鲜 Seafood', key: 'seafood' },
    { label: '菌菇 Fungi', key: 'fungi' },
    { label: '其他 Other', key: 'other' }
  ];

  const filteredIngredients = ingredients.filter(item => {
    // 1. Filter by Category
    const categoryMatch = activeCategory === '全部 All' || item.category === CATEGORIES.find(c => c.label === activeCategory)?.key;
    // 2. Filter by Search
    const searchMatch = item.name.includes(searchQuery) || item.enName.toLowerCase().includes(searchQuery.toLowerCase());
    
    return categoryMatch && searchMatch;
  });

  const selectedCount = ingredients.filter(i => i.selected).length;
  const popularIngredients = filteredIngredients.filter(i => i.popular);
  const frequentIngredients = filteredIngredients.filter(i => !i.popular);

  return (
    <div className="flex flex-col h-full bg-background-light relative overflow-hidden">
      {/* Background Texture */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-60 bg-rice-paper mix-blend-multiply"></div>

      {/* Header */}
      <header className="flex-none pt-6 pb-2 px-5 bg-gradient-to-b from-background-light via-background-light to-transparent z-20">
        {/* Search */}
        <div className="relative w-full mb-6 group">
            <div className="absolute inset-0 bg-primary-light/5 rounded-full blur-xl group-hover:bg-primary-light/10 transition-colors"></div>
            <label className="relative flex items-center w-full h-12 rounded-full bg-white border border-stone-100 shadow-sm backdrop-blur-sm transition-all focus-within:ring-2 focus-within:ring-primary-light/20 focus-within:border-primary-light">
                <div className="pl-4 pr-3 text-stone-400">
                    <span className="material-symbols-outlined text-[20px]">search</span>
                </div>
                <input 
                    className="w-full bg-transparent border-none p-0 text-base text-ink placeholder:text-stone-400 focus:ring-0 leading-normal" 
                    placeholder="搜索食材... (Search ingredients)" 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                   <button onClick={() => setSearchQuery('')} className="p-2 text-stone-300 hover:text-stone-500">
                     <span className="material-symbols-outlined text-[18px]">close</span>
                   </button>
                )}
                <div className="pr-4 border-l border-stone-100 pl-3 ml-1">
                    <button onClick={() => alert('语音搜索功能即将上线 (Voice search coming soon)')}>
                       <span className="material-symbols-outlined text-stone-400 cursor-pointer hover:text-primary-light transition-colors text-[20px]">mic</span>
                    </button>
                </div>
            </label>
        </div>

        {/* Categories Chips */}
        <div className="flex gap-3 overflow-x-auto hide-scrollbar py-1">
          {CATEGORIES.map((cat) => (
            <button 
              key={cat.label}
              onClick={() => setActiveCategory(cat.label)}
              className={`flex-none px-5 h-9 rounded-full transition-all active:scale-95 text-sm font-medium border
                ${activeCategory === cat.label 
                  ? 'bg-primary-light text-white shadow-lg shadow-primary-light/20 border-transparent font-semibold' 
                  : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'}`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </header>

      {/* Grid Content */}
      <main className="flex-1 overflow-y-auto hide-scrollbar px-5 pb-32 pt-2 z-10">
        
        {/* Empty State */}
        {filteredIngredients.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 opacity-50">
                <span className="text-6xl mb-4">🥬</span>
                <p className="text-stone-400 font-serif">未找到相关食材</p>
                <button onClick={() => {setSearchQuery(''); setActiveCategory('全部 All');}} className="mt-4 text-primary-light text-sm underline">清除筛选</button>
            </div>
        )}

        {/* Popular Section */}
        {popularIngredients.length > 0 && (
            <>
                <div className="flex items-center justify-between mb-4 mt-2">
                    <h2 className="font-serif text-lg font-bold text-ink flex items-center gap-2">
                        <span className="w-1 h-5 bg-primary-light rounded-full"></span>
                        {activeCategory === '全部 All' ? '本季热门 (Trending)' : '热门 (Popular)'}
                    </h2>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pb-6">
                {popularIngredients.map((item) => (
                    <div 
                        key={item.id}
                        onClick={() => toggleIngredient(item.id)}
                        className={`group relative flex flex-col items-center justify-center p-4 rounded-[2rem] border cursor-pointer h-32 transition-all duration-300
                        ${item.selected 
                            ? 'bg-secondary/10 border-primary-light/50 shadow-sm' 
                            : 'bg-white border-transparent hover:border-stone-200 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)] hover:shadow-lg'}`}
                    >
                        {item.selected && (
                        <div className="seal-mark absolute top-3 right-3 w-6 h-6 rounded-full border border-accent/30 bg-white/80 flex items-center justify-center shadow-sm z-10">
                            <div className="w-4 h-4 rounded-full bg-accent flex items-center justify-center">
                                <span className="material-symbols-outlined text-[10px] text-white font-bold">check</span>
                            </div>
                        </div>
                        )}
                        <span className="text-4xl mb-2 filter drop-shadow-sm transition-transform group-hover:scale-110 duration-300">{item.icon}</span>
                        <span className="text-ink text-sm font-bold tracking-tight">{item.name}</span>
                        <span className="text-stone-400 text-[10px] font-medium mt-0.5 font-sans">{item.enName}</span>
                    </div>
                ))}
                </div>
            </>
        )}

        {/* Frequent/Other Section */}
        {frequentIngredients.length > 0 && (
            <>
                <div className="flex items-center justify-between mb-4 mt-2">
                    <h2 className="font-serif text-lg font-bold text-ink flex items-center gap-2">
                        <span className="w-1 h-5 bg-stone-300 rounded-full"></span>
                        {activeCategory === '全部 All' ? '常买食材 (Frequent)' : '更多 (More)'}
                    </h2>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pb-6">
                    {frequentIngredients.map((item) => (
                    <div 
                        key={item.id}
                        onClick={() => toggleIngredient(item.id)}
                        className={`group relative flex flex-col items-center justify-center p-4 rounded-[2rem] border cursor-pointer h-32 transition-all duration-300 grayscale opacity-80 hover:grayscale-0 hover:opacity-100
                            ${item.selected 
                            ? 'bg-secondary/10 border-primary-light/50 shadow-sm grayscale-0 opacity-100' 
                            : 'bg-white border-transparent hover:border-stone-200 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)]'}`}
                    >
                        {item.selected && (
                            <div className="seal-mark absolute top-3 right-3 w-6 h-6 rounded-full border border-accent/30 bg-white/80 flex items-center justify-center shadow-sm z-10">
                                <div className="w-4 h-4 rounded-full bg-accent flex items-center justify-center">
                                    <span className="material-symbols-outlined text-[10px] text-white font-bold">check</span>
                                </div>
                            </div>
                            )}
                        <span className="text-4xl mb-2">{item.icon}</span>
                        <span className="text-stone-700 text-sm font-bold tracking-tight">{item.name}</span>
                        <span className="text-stone-400 text-[10px] font-medium mt-0.5 font-sans">{item.enName}</span>
                    </div>
                    ))}
                </div>
            </>
        )}
      </main>

      {/* Floating Action Button */}
      <div className="absolute bottom-0 left-0 right-0 z-30 pointer-events-none">
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background-light via-background-light/90 to-transparent"></div>
        <div className="relative px-5 pb-24 flex flex-col gap-4 pointer-events-auto">
             {selectedCount > 0 && (
                 <button 
                    onClick={onGoToRecipes}
                    className="w-full h-14 rounded-2xl bg-primary-light hover:bg-primary-dark text-white shadow-float flex items-center justify-between px-6 transition-all active:scale-[0.98] group"
                 >
                    <div className="flex items-center gap-3">
                        <div className="flex -space-x-2">
                             {ingredients.filter(i => i.selected).slice(0,3).map(i => (
                                 <div key={i.id} className="w-6 h-6 rounded-full bg-white/20 border border-white/10 backdrop-blur-sm flex items-center justify-center text-[10px]">
                                     {i.icon}
                                 </div>
                             ))}
                             {selectedCount > 3 && <div className="w-6 h-6 rounded-full bg-white/20 border border-white/10 flex items-center justify-center text-[10px]">...</div>}
                        </div>
                        <span className="text-sm font-medium text-white/90">已选 {selectedCount} 种</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-base font-bold tracking-wide">查看匹配食谱</span>
                        <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
                    </div>
                 </button>
             )}
        </div>
      </div>
    </div>
  );
};

export default IngredientView;
