import React, { useState } from 'react';
import { Recipe } from '../types';

interface RecipeListViewProps {
  recipes: Recipe[];
  toggleFavorite?: (id: string) => void;
  onRecipeClick: (recipe: Recipe) => void;
}

const RecipeListView: React.FC<RecipeListViewProps> = ({ recipes, toggleFavorite, onRecipeClick }) => {
  const [activeCuisine, setActiveCuisine] = useState('全部');
  const [sortBy, setSortBy] = useState<'default' | 'calories-asc' | 'calories-desc'>('default');

  const CUISINES = ['全部', '粤菜', '川菜', '湘菜', '苏菜', '鲁菜', '浙菜', '闽菜', '徽菜', '东北菜'];

  // Filtering & Sorting
  const displayedRecipes = recipes
    .filter(r => activeCuisine === '全部' || r.cuisine === activeCuisine)
    .sort((a, b) => {
        if (sortBy === 'calories-asc') return a.calories - b.calories;
        if (sortBy === 'calories-desc') return b.calories - a.calories;
        return 0; // Default order
    });

  const toggleSort = () => {
      if (sortBy === 'default') setSortBy('calories-asc');
      else if (sortBy === 'calories-asc') setSortBy('calories-desc');
      else setSortBy('default');
  };

  const getSortLabel = () => {
      if (sortBy === 'calories-asc') return '热量: 低 -> 高';
      if (sortBy === 'calories-desc') return '热量: 高 -> 低';
      return '默认排序';
  };

  return (
    <div className="flex flex-col h-full bg-background-light relative text-ink">
       <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.08] mix-blend-multiply bg-ink-wash bg-cover bg-center"></div>
       <div className="fixed inset-0 pointer-events-none z-0 opacity-40 bg-rice-paper"></div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-background-light/90 backdrop-blur-md border-b border-stone-200">
        <div className="h-4 w-full"></div>
        <div className="flex items-center justify-between px-4 pb-3 relative z-10">
            <button className="flex items-center justify-center w-10 h-10 -ml-2 rounded-full hover:bg-stone-100 transition-colors">
                <span className="material-symbols-outlined text-ink">arrow_back</span>
            </button>
            <div className="flex-1 px-4 text-center">
                <h1 className="text-xl font-bold text-ink tracking-widest font-serif">食谱大全</h1>
                <p className="text-[10px] text-stone-500 mt-0.5 tracking-wider">中华美食 · 八大菜系</p>
            </div>
            <button className="flex items-center justify-center w-10 h-10 -mr-2 rounded-full hover:bg-stone-100 transition-colors relative">
                <span className="material-symbols-outlined text-ink">tune</span>
                <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full ring-2 ring-white"></span>
            </button>
        </div>

        {/* Filters */}
        <div className="px-4 pb-4 space-y-3 relative z-10">
            <div className="relative">
                <button 
                    onClick={toggleSort}
                    className="w-full flex items-center justify-between bg-white/80 border border-stone-200 rounded-lg px-4 py-3 shadow-sm active:scale-[0.99] transition-transform backdrop-blur-sm group hover:border-primary-light"
                >
                    <div className="flex items-center gap-2">
                        <span className={`material-symbols-outlined text-primary text-[20px] transition-transform duration-300 ${sortBy !== 'default' ? 'rotate-180' : ''}`}>sort</span>
                        <span className="text-sm font-medium text-ink tracking-wide">排序：{getSortLabel()}</span>
                    </div>
                    <span className="material-symbols-outlined text-stone-400 group-hover:text-primary">expand_more</span>
                </button>
            </div>
            <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-1 -mx-4 px-4">
                {CUISINES.map((tag) => (
                    <button 
                        key={tag}
                        onClick={() => setActiveCuisine(tag)}
                        className={`flex-shrink-0 px-4 py-1.5 rounded-md text-sm font-medium transition-colors border shadow-sm whitespace-nowrap
                        ${activeCuisine === tag 
                            ? 'bg-ink text-white border-ink' 
                            : 'bg-white/60 border-stone-300 text-ink hover:border-primary hover:text-primary'}`}
                    >
                        {tag}
                    </button>
                ))}
            </div>
        </div>
      </header>

      {/* List */}
      <main className="flex-1 overflow-y-auto px-4 pb-32 pt-4 space-y-6 relative z-10">
        {displayedRecipes.length === 0 ? (
            <div className="text-center py-20 text-stone-400">
                <span className="material-symbols-outlined text-5xl mb-2 opacity-50">ramen_dining</span>
                <p>暂无该分类食谱</p>
            </div>
        ) : (
            displayedRecipes.map((recipe, index) => (
                <article 
                    key={recipe.id}
                    onClick={() => onRecipeClick(recipe)}
                    className={`bg-white/80 rounded-none p-4 shadow-sm border-l-4 border-y border-r border-y-stone-100 border-r-stone-100 flex gap-4 active:bg-stone-50 transition-colors cursor-pointer relative overflow-hidden group
                    ${index % 2 === 0 ? 'border-l-primary' : 'border-l-accent'}`}
                >
                    {/* Decorative Fold */}
                    {index === 0 && activeCuisine === '全部' && <div className="absolute -right-6 -top-6 w-16 h-16 bg-stone-50 rotate-45 transform"></div>}

                    {/* Image Section */}
                    <div className="relative shrink-0 flex gap-3">
                        <div className="w-6 py-1 bg-stone-100 rounded-sm flex items-center justify-center border border-stone-200">
                            <span className="writing-vertical-rl text-[10px] font-bold text-ink tracking-[0.2em] leading-none opacity-80">{recipe.cuisine}</span>
                        </div>
                        <div 
                            className="w-24 h-24 rounded-sm bg-stone-200 bg-cover bg-center shadow-inner relative overflow-hidden ring-1 ring-black/5"
                            style={{ backgroundImage: `url('${recipe.image}')`}}
                        >
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="flex-1 flex flex-col justify-between py-0.5 pl-1">
                        <div>
                            <div className="flex justify-between items-start">
                                <h3 className="text-lg font-bold text-ink leading-tight pr-2 font-serif">{recipe.title}</h3>
                                <button 
                                    onClick={(e) => { e.stopPropagation(); toggleFavorite?.(recipe.id); }}
                                    className="w-8 h-8 flex items-center justify-center border border-stone-200 rounded bg-white hover:border-accent/30 active:scale-90 transition-transform"
                                >
                                    <span className={`material-symbols-outlined text-[18px] transition-colors ${recipe.favorite ? 'text-accent filled' : 'text-stone-300'}`}>favorite</span>
                                </button>
                            </div>
                            <p className="text-xs text-stone-500 mt-1 font-serif italic">{recipe.description}</p>
                        </div>

                        <div className="mt-3 border-t border-dashed border-stone-200 pt-2">
                            <div className="flex items-baseline justify-between mb-1.5">
                                <div className="flex items-baseline gap-1">
                                    <span className="text-accent font-bold text-xl font-display">{recipe.calories}</span>
                                    <span className="text-[10px] text-stone-500 font-medium">千卡</span>
                                </div>
                                <span className="text-[10px] text-stone-400 bg-stone-100 px-1.5 py-0.5 rounded">{recipe.time} 分钟</span>
                            </div>
                            <div className="flex justify-between mt-1 text-[10px] text-stone-500 font-medium tracking-wide">
                                <span className="flex items-center gap-1">步骤 {recipe.steps}</span>
                                {recipe.tags.slice(0, 2).map(tag => (
                                     <span key={tag} className="flex items-center gap-1 border-l border-stone-200 pl-2">{tag}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                    
                    {/* Badge */}
                    {index === 0 && activeCuisine === '全部' && (
                        <div className="absolute top-2 left-[4.5rem] border border-accent text-accent px-1 py-0.5 text-[9px] bg-white/90 rounded-sm font-bold shadow-sm rotate-[-2deg]">
                            推荐
                        </div>
                    )}
                </article>
            ))
        )}
      </main>
    </div>
  );
};

export default RecipeListView;
