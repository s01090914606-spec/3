import React from 'react';
import { ShoppingItem } from '../types';

interface ShoppingListViewProps {
  items: ShoppingItem[];
  toggleItem: (id: string) => void;
  onClearChecked: () => void;
}

const ShoppingListView: React.FC<ShoppingListViewProps> = ({ items, toggleItem, onClearChecked }) => {
  const freshItems = items.filter(i => i.category === 'fresh');
  const seasoningItems = items.filter(i => i.category === 'seasoning');
  const dryItems = items.filter(i => i.category === 'dry');
  const otherItems = items.filter(i => i.category === 'other');

  const handleShare = () => {
    const listText = items.map(i => `${i.checked ? '[x]' : '[ ]'} ${i.name}`).join('\n');
    alert(`清单内容已复制到剪贴板 (模拟):\n\n${listText}`);
  };

  const renderGroup = (title: string, groupItems: ShoppingItem[], icon: string) => (
    groupItems.length > 0 ? (
        <div className="mb-8">
        {/* Divider */}
        <div className="flex items-center gap-4 mb-4">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-stone-300 to-transparent opacity-30"></div>
            <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary-light text-sm opacity-80">{icon}</span>
                <h2 className="font-serif text-lg font-bold text-ink">{title}</h2>
            </div>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-stone-300 to-transparent opacity-30"></div>
        </div>

        <div className="space-y-3">
            {groupItems.map(item => (
            <label 
                key={item.id}
                className={`group flex w-full cursor-pointer items-center justify-between rounded-2xl p-4 transition-all
                ${item.checked 
                    ? 'bg-white/50 opacity-60' 
                    : 'bg-white shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] hover:shadow-md border border-transparent hover:border-primary-light/10'}`}
            >
                <div className="flex items-center gap-4">
                <input 
                    type="checkbox" 
                    checked={item.checked}
                    onChange={() => toggleItem(item.id)}
                    className="custom-checkbox flex-shrink-0"
                />
                <div className="flex flex-col">
                    <span className={`text-base font-medium transition-colors duration-300 ${item.checked ? 'text-stone-400 line-through decoration-stone-300/50' : 'text-ink group-hover:text-primary-light'}`}>
                        {item.name}
                    </span>
                    <span className="text-xs text-stone-400">{item.details}</span>
                </div>
                </div>
                {!item.checked && (
                    <div className="h-8 w-8 rounded-full bg-background-light flex items-center justify-center text-stone-300">
                        <span className="material-symbols-outlined text-[18px]">drag_handle</span>
                    </div>
                )}
            </label>
            ))}
        </div>
        </div>
    ) : null
  );

  return (
    <div className="flex flex-col h-full bg-background-light relative overflow-hidden">
        <div className="fixed inset-0 pointer-events-none z-0 opacity-40 bg-rice-paper"></div>

        {/* Header */}
        <header className="relative z-10 flex items-end justify-between px-6 pb-4 pt-12">
            <div className="flex flex-col">
                <span className="text-xs font-medium tracking-widest text-stone-400 uppercase mb-1">ShiKe • 食刻</span>
                <h1 className="font-serif text-3xl font-bold text-ink tracking-wide">采购清单</h1>
            </div>
            <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white/50 backdrop-blur-sm text-ink transition hover:bg-white active:scale-95">
                <span className="material-symbols-outlined">more_vert</span>
            </button>
        </header>

        <main className="relative z-10 flex-1 overflow-y-auto hide-scrollbar px-6 pb-24">
            {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-stone-400">
                    <span className="material-symbols-outlined text-5xl mb-2 opacity-30">shopping_basket</span>
                    <p>清单空空如也</p>
                </div>
            ) : (
                <>
                    {renderGroup('生鲜', freshItems, 'eco')}
                    {renderGroup('调味', seasoningItems, 'soup_kitchen')}
                    {renderGroup('干货', dryItems, 'grass')}
                    {renderGroup('其他', otherItems, 'inventory_2')}
                </>
            )}
        </main>

        {/* Floating Footer */}
        <div className="absolute bottom-24 left-0 right-0 z-20 flex justify-center gap-4 px-6 pointer-events-none">
             <button 
                onClick={handleShare}
                className="pointer-events-auto shadow-lg shadow-primary-light/20 bg-primary-light hover:bg-primary-dark text-white rounded-full px-6 py-3 flex items-center gap-2 transition-transform active:scale-95 group"
             >
                <span className="material-symbols-outlined text-[20px]">ios_share</span>
                <span className="font-bold text-sm tracking-wide">分享清单</span>
                <div className="w-2 h-2 rounded-full bg-white/30 ml-1"></div>
             </button>
             <button 
                onClick={onClearChecked}
                className="pointer-events-auto shadow-lg bg-white border border-stone-100 hover:bg-stone-50 text-stone-500 rounded-full px-6 py-3 flex items-center gap-2 transition-transform active:scale-95"
             >
                <span className="material-symbols-outlined text-[20px]">cleaning_services</span>
                <span className="font-bold text-sm tracking-wide">清空已选</span>
             </button>
        </div>
    </div>
  );
};

export default ShoppingListView;
