import React from 'react';
import { Recipe } from '../types';

interface RecipeDetailViewProps {
  recipe: Recipe;
  onBack: () => void;
  toggleFavorite: (id: string) => void;
}

const RecipeDetailView: React.FC<RecipeDetailViewProps> = ({ recipe, onBack, toggleFavorite }) => {
  return (
    <div className="flex flex-col h-full bg-background-light relative text-ink animate-[fadeIn_0.3s_ease-out]">
      <div className="fixed inset-0 pointer-events-none z-0 opacity-40 bg-rice-paper"></div>

      {/* Header Image Area */}
      <div className="relative h-64 shrink-0 w-full overflow-hidden z-10">
         <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
            style={{ backgroundImage: `url('${recipe.image}')` }}
         ></div>
         <div className="absolute inset-0 bg-gradient-to-t from-background-light via-transparent to-black/30"></div>
         
         {/* Navigation Bar */}
         <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-20 pt-safe">
             <button 
                onClick={onBack}
                className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition-colors"
             >
                 <span className="material-symbols-outlined">arrow_back</span>
             </button>
             <button 
                onClick={() => toggleFavorite(recipe.id)}
                className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center transition-colors hover:bg-white/40"
             >
                 <span className={`material-symbols-outlined ${recipe.favorite ? 'text-red-500 filled' : 'text-white'}`}>favorite</span>
             </button>
         </div>
      </div>

      {/* Content Container */}
      <main className="flex-1 overflow-y-auto -mt-6 rounded-t-3xl bg-background-light relative z-20 px-6 pt-8 pb-32 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] hide-scrollbar">
          
          {/* Title & Tags */}
          <div className="mb-8 text-center">
              <div className="flex justify-center gap-2 mb-3">
                  <span className="px-2 py-0.5 border border-primary-light/30 text-primary-light text-[10px] font-bold rounded tracking-widest uppercase">{recipe.cuisine}</span>
                  {recipe.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="px-2 py-0.5 bg-stone-100 text-stone-500 text-[10px] rounded tracking-wide">{tag}</span>
                  ))}
              </div>
              <h1 className="text-2xl font-bold font-serif text-ink mb-2">{recipe.title}</h1>
              <p className="text-stone-400 text-sm font-serif italic">{recipe.description}</p>
          </div>

          {/* Stats Row */}
          <div className="flex justify-between items-center bg-white rounded-2xl p-4 shadow-sm border border-stone-100 mb-8">
              <div className="flex flex-col items-center flex-1 border-r border-stone-100">
                  <span className="material-symbols-outlined text-primary-light mb-1">schedule</span>
                  <span className="text-xs text-stone-400">时间</span>
                  <span className="text-sm font-bold text-ink">{recipe.time} <span className="text-[10px] font-normal">分钟</span></span>
              </div>
              <div className="flex flex-col items-center flex-1 border-r border-stone-100">
                  <span className="material-symbols-outlined text-accent mb-1">local_fire_department</span>
                  <span className="text-xs text-stone-400">热量</span>
                  <span className="text-sm font-bold text-ink">{recipe.calories} <span className="text-[10px] font-normal">千卡</span></span>
              </div>
              <div className="flex flex-col items-center flex-1">
                  <span className="material-symbols-outlined text-stone-400 mb-1">format_list_numbered</span>
                  <span className="text-xs text-stone-400">步骤</span>
                  <span className="text-sm font-bold text-ink">{recipe.steps} <span className="text-[10px] font-normal">步</span></span>
              </div>
          </div>

          {/* Ingredients Section */}
          <div className="mb-8">
              <h2 className="font-serif text-lg font-bold text-ink flex items-center gap-2 mb-4">
                  <span className="w-1 h-5 bg-primary-light rounded-full"></span>
                  食材清单 (Ingredients)
              </h2>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  {recipe.ingredientsList && recipe.ingredientsList.length > 0 ? (
                      recipe.ingredientsList.map((ing, idx) => (
                          <div key={idx} className="flex justify-between items-baseline border-b border-dashed border-stone-200 pb-2">
                              <span className="text-sm text-ink font-medium">{ing.name}</span>
                              <span className="text-xs text-stone-400">{ing.amount}</span>
                          </div>
                      ))
                  ) : (
                      <div className="col-span-2 text-stone-400 text-sm italic py-2">暂无详细食材信息</div>
                  )}
              </div>
          </div>

          {/* Steps Section */}
          <div>
              <h2 className="font-serif text-lg font-bold text-ink flex items-center gap-2 mb-6">
                  <span className="w-1 h-5 bg-stone-300 rounded-full"></span>
                  烹饪步骤 (Steps)
              </h2>
              <div className="space-y-6 relative">
                  {/* Vertical Line */}
                  <div className="absolute left-[11px] top-2 bottom-4 w-[1px] bg-stone-200"></div>

                  {recipe.detailedSteps && recipe.detailedSteps.length > 0 ? (
                      recipe.detailedSteps.map((step, idx) => (
                          <div key={idx} className="flex gap-4 relative">
                              <div className="flex-none w-6 h-6 rounded-full bg-white border-2 border-primary-light z-10 flex items-center justify-center text-[10px] font-bold text-primary-light shadow-sm mt-0.5">
                                  {idx + 1}
                              </div>
                              <div className="flex-1 pb-2">
                                  <p className="text-sm text-ink/80 leading-relaxed font-sans text-justify">{step}</p>
                              </div>
                          </div>
                      ))
                  ) : (
                      <div className="text-stone-400 text-sm italic">暂无详细步骤</div>
                  )}
              </div>
          </div>

          {/* Finish Button Area */}
          <div className="mt-12 mb-4">
             <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-primary via-primary-light to-primary text-white font-bold tracking-widest shadow-lg shadow-primary-light/30 active:scale-[0.98] transition-transform flex items-center justify-center gap-2">
                 <span className="material-symbols-outlined">restaurant</span>
                 开始烹饪
             </button>
          </div>
      </main>
    </div>
  );
};

export default RecipeDetailView;
