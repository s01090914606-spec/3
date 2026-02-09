import React, { useState } from 'react';
import IngredientView from './components/IngredientView';
import RecipeListView from './components/RecipeListView';
import ShoppingListView from './components/ShoppingListView';
import ProfileView from './components/ProfileView';
import RecipeDetailView from './components/RecipeDetailView';
import { View, Ingredient, Recipe, ShoppingItem } from './types';

// Mock Data
const MOCK_INGREDIENTS: Ingredient[] = [
  { id: '1', name: '西兰花', enName: 'Broccoli', icon: '🥦', category: 'vegetable', selected: true, popular: true },
  { id: '2', name: '娃娃菜', enName: 'Baby Cabbage', icon: '🥬', category: 'vegetable', selected: false, popular: true },
  { id: '3', name: '牛腱子', enName: 'Beef Shank', icon: '🥩', category: 'meat', selected: false, popular: true },
  { id: '4', name: '虾仁', enName: 'Shrimp', icon: '🍤', category: 'seafood', selected: true, popular: true },
  { id: '5', name: '香菇', enName: 'Shiitake', icon: '🍄', category: 'fungi', selected: true, popular: true },
  { id: '6', name: '鸡胸肉', enName: 'Chicken', icon: '🍗', category: 'meat', selected: false, popular: true },
  { id: '7', name: '土豆', enName: 'Potato', icon: '🥔', category: 'vegetable', selected: false, popular: true },
  { id: '8', name: '番茄', enName: 'Tomato', icon: '🍅', category: 'vegetable', selected: false, popular: true },
  { id: '9', name: '鸡蛋', enName: 'Egg', icon: '🥚', category: 'other', selected: false, popular: true },
  { id: '10', name: '豆腐', enName: 'Tofu', icon: '🧊', category: 'other', selected: false, popular: false },
  { id: '11', name: '胡萝卜', enName: 'Carrot', icon: '🥕', category: 'vegetable', selected: false, popular: false },
  { id: '12', name: '青椒', enName: 'Pepper', icon: '🫑', category: 'vegetable', selected: false, popular: false },
  { id: '13', name: '五花肉', enName: 'Pork Belly', icon: '🥓', category: 'meat', selected: false, popular: true },
  { id: '14', name: '茄子', enName: 'Eggplant', icon: '🍆', category: 'vegetable', selected: false, popular: false },
  { id: '15', name: '鲈鱼', enName: 'Sea Bass', icon: '🐟', category: 'seafood', selected: false, popular: false },
];

const MOCK_RECIPES: Recipe[] = [
  { 
    id: 'r1', title: '虾仁蒸豆腐', description: '“清淡鲜美，老少皆宜”', 
    calories: 180, time: 15, steps: 4, tags: ['高蛋白'], 
    image: 'https://images.unsplash.com/photo-1541544438392-5cb004d26279?q=80&w=2672&auto=format&fit=crop',
    cuisine: '粤菜', favorite: true,
    ingredientsList: [
      { name: '嫩豆腐', amount: '1盒' },
      { name: '鲜虾仁', amount: '100g' },
      { name: '葱花', amount: '适量' },
      { name: '蒸鱼豉油', amount: '2勺' },
      { name: '香油', amount: '1勺' }
    ],
    detailedSteps: [
      '将嫩豆腐切成小方块，整齐码放在盘中。',
      '鲜虾仁洗净，沥干水分，放在豆腐块上。',
      '放入蒸锅，水开后大火蒸8-10分钟。',
      '出锅后倒掉多余的水分，淋上蒸鱼豉油和香油，撒上葱花即可。'
    ]
  },
  { 
    id: 'r2', title: '麻婆豆腐', description: '“麻辣鲜香，下饭神器”', 
    calories: 240, time: 25, steps: 5, tags: ['下饭', '经典'], 
    image: 'https://images.unsplash.com/photo-1624370215730-81f1807d9302?q=80&w=2670&auto=format&fit=crop',
    cuisine: '川菜', favorite: false,
    ingredientsList: [
      { name: '老豆腐', amount: '400g' },
      { name: '牛肉末', amount: '50g' },
      { name: '豆瓣酱', amount: '1大勺' },
      { name: '花椒粉', amount: '1小勺' },
      { name: '蒜苗', amount: '2根' },
      { name: '水淀粉', amount: '适量' }
    ],
    detailedSteps: [
      '豆腐切块，入开水锅焯烫去除豆腥味，捞出沥干。',
      '起锅烧油，下入牛肉末炒至酥香，加入豆瓣酱炒出红油。',
      '加入蒜末、姜末爆香，加入适量清水或高汤煮开。',
      '放入豆腐块，中小火烧煮3-5分钟入味，多次少量加入水淀粉勾芡。',
      '出锅装盘，撒上花椒粉和蒜苗段即可。'
    ]
  },
  { 
    id: 'r3', title: '地三鲜', description: '“鲜浓入味，东北老味道”', 
    calories: 320, time: 20, steps: 4, tags: ['家常', '素食'], 
    image: 'https://images.unsplash.com/photo-1632832822769-6d55239a5c88?q=80&w=2670&auto=format&fit=crop',
    cuisine: '东北菜', favorite: false,
    ingredientsList: [
      { name: '土豆', amount: '1个' },
      { name: '茄子', amount: '1根' },
      { name: '青椒', amount: '1个' },
      { name: '蒜末', amount: '适量' },
      { name: '生抽', amount: '2勺' },
      { name: '糖', amount: '1勺' }
    ],
    detailedSteps: [
      '土豆、茄子去皮切滚刀块，青椒切块备用。',
      '锅中多放油，将土豆和茄子分别煎炸至表面金黄软糯，沥油备用。',
      '锅留底油，爆香蒜末，放入煎好的土豆茄子和青椒块翻炒。',
      '加入调好的酱汁（生抽、糖、盐、淀粉水），大火收汁即可。'
    ]
  },
  { 
    id: 'r4', title: '家常红烧肉', description: '“肥而不腻，入口即化”', 
    calories: 450, time: 60, steps: 8, tags: ['硬菜'], 
    image: 'https://images.unsplash.com/photo-1601618332906-896894c92476?q=80&w=2400&auto=format&fit=crop',
    cuisine: '湘菜', favorite: false,
    ingredientsList: [
        { name: '五花肉', amount: '500g' },
        { name: '冰糖', amount: '20g' },
        { name: '生姜', amount: '3片' },
        { name: '八角', amount: '2个' },
        { name: '桂皮', amount: '1小块' }
    ],
    detailedSteps: [
        '五花肉切成2-3厘米见方的块，冷水下锅焯水，撇去浮沫捞出。',
        '锅中不放油，下入五花肉中小火煸炒出油脂，盛出备用。',
        '锅留底油，放入冰糖小火炒出糖色（枣红色）。',
        '倒入五花肉快速翻炒上色，加入姜片、八角、桂皮炒香。',
        '加入没过肉的开水，小火炖煮45-60分钟。',
        '最后大火收汁，至汤汁浓稠包裹在肉上即可。'
    ]
  },
  { 
    id: 'r5', title: '清蒸鲈鱼', description: '“最大程度保留鱼肉鲜美”', 
    calories: 160, time: 15, steps: 3, tags: ['健康', '低脂'], 
    image: 'https://images.unsplash.com/photo-1658428135835-2633642c672e?q=80&w=2670&auto=format&fit=crop',
    cuisine: '浙菜', favorite: true,
    ingredientsList: [
        { name: '鲈鱼', amount: '1条' },
        { name: '姜丝', amount: '20g' },
        { name: '葱丝', amount: '20g' },
        { name: '红椒丝', amount: '10g' },
        { name: '蒸鱼豉油', amount: '3勺' }
    ],
    detailedSteps: [
        '鲈鱼处理干净，背部划刀，用盐和料酒腌制10分钟。',
        '盘底铺姜片，放上鱼，水开后上锅大火蒸8分钟，关火虚蒸2分钟。',
        '倒掉盘中腥水，铺上大量葱姜红椒丝。',
        '淋上蒸鱼豉油，最后泼上一勺滚油激发香味即可。'
    ]
  },
  // Adding placeholder data for other items to prevent crash if clicked
  { 
    id: 'r6', title: '扬州狮子头', description: '“淮扬名菜，口感松软”', 
    calories: 380, time: 120, steps: 10, tags: ['功夫菜'], 
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=2629&auto=format&fit=crop',
    cuisine: '苏菜', favorite: false, ingredientsList: [{name: '猪肉', amount: '500g'}], detailedSteps: ['细切粗斩肉馅。', '团成大肉丸。', '小火慢炖2小时。']
  },
  { 
    id: 'r7', title: '宫保鸡丁', description: '“酸甜微辣，花生酥脆”', 
    calories: 290, time: 20, steps: 6, tags: ['下饭'], 
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=2552&auto=format&fit=crop',
    cuisine: '川菜', favorite: false, ingredientsList: [{name: '鸡胸肉', amount: '300g'}, {name: '花生米', amount: '50g'}], detailedSteps: ['鸡肉切丁腌制。', '调好宫保汁。', '炒香干辣椒，下鸡肉滑散，倒入料汁花生翻炒。']
  },
  { 
    id: 'r8', title: '西湖牛肉羹', description: '“润喉开胃，江南风味”', 
    calories: 120, time: 15, steps: 4, tags: ['汤羹'], 
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=2671&auto=format&fit=crop',
    cuisine: '浙菜', favorite: false, ingredientsList: [{name: '牛肉馅', amount: '100g'}, {name: '鸡蛋', amount: '1个'}], detailedSteps: ['牛肉馅焯水去浮沫。', '高汤煮开，勾芡。', '淋入蛋液，撒上香菜。']
  },
  { 
    id: 'r9', title: '佛跳墙(简易版)', description: '“海味集大成者，浓汤”', 
    calories: 400, time: 180, steps: 12, tags: ['奢华', '滋补'], 
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=2535&auto=format&fit=crop',
    cuisine: '闽菜', favorite: false, ingredientsList: [{name: '鲍鱼', amount: '2只'}, {name: '海参', amount: '2只'}, {name: '花胶', amount: '2片'}], detailedSteps: ['所有干货泡发。', '高汤慢炖3小时。']
  },
  { 
    id: 'r10', title: '葱烧海参', description: '“葱香浓郁，软糯Q弹”', 
    calories: 220, time: 40, steps: 5, tags: ['传统'], 
    image: 'https://images.unsplash.com/photo-1639634563852-602925b6424e?q=80&w=2574&auto=format&fit=crop',
    cuisine: '鲁菜', favorite: false, ingredientsList: [{name: '海参', amount: '3根'}, {name: '大葱', amount: '2根'}], detailedSteps: ['炸葱油。', '烧制海参入味。', '淋入葱油。']
  },
   { 
    id: 'r11', title: '臭鳜鱼', description: '“闻着臭，吃着香”', 
    calories: 250, time: 45, steps: 7, tags: ['特色'], 
    image: 'https://images.unsplash.com/photo-1589139598818-494f6c5890df?q=80&w=2670&auto=format&fit=crop',
    cuisine: '徽菜', favorite: false, ingredientsList: [{name: '鳜鱼', amount: '1条'}], detailedSteps: ['鱼腌制发酵。', '煎鱼两面金黄。', '红烧入味。']
  }
];

const MOCK_SHOPPING: ShoppingItem[] = [
  { id: 's1', name: '鸡胸肉', details: '300g • 低脂', category: 'fresh', checked: false },
  { id: 's2', name: '西蓝花', details: '1颗 • 维生素C', category: 'fresh', checked: true },
  { id: 's3', name: '鲜虾', details: '500g • 高蛋白', category: 'fresh', checked: false },
  { id: 's4', name: '低钠酱油', details: '1瓶', category: 'seasoning', checked: false },
  { id: 's5', name: '蚝油', details: '1瓶', category: 'seasoning', checked: false },
  { id: 's6', name: '木耳', details: '50g • 泡发用', category: 'dry', checked: false },
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('ingredients');
  const [ingredients, setIngredients] = useState(MOCK_INGREDIENTS);
  const [recipes, setRecipes] = useState(MOCK_RECIPES);
  const [shoppingItems, setShoppingItems] = useState(MOCK_SHOPPING);
  
  // New state for detailed view
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const toggleIngredient = (id: string) => {
    setIngredients(prev => prev.map(i => i.id === id ? { ...i, selected: !i.selected } : i));
  };

  const toggleShoppingItem = (id: string) => {
    setShoppingItems(prev => prev.map(i => i.id === id ? { ...i, checked: !i.checked } : i));
  };

  const toggleRecipeFavorite = (id: string) => {
      setRecipes(prev => prev.map(r => r.id === id ? { ...r, favorite: !r.favorite } : r));
      // Update selected recipe if it's currently open
      if (selectedRecipe && selectedRecipe.id === id) {
          setSelectedRecipe(prev => prev ? { ...prev, favorite: !prev.favorite } : null);
      }
  };

  const clearCheckedShoppingItems = () => {
      if (window.confirm('确定要清除所有已购买的商品吗？(Clear all checked items?)')) {
          setShoppingItems(prev => prev.filter(i => !i.checked));
      }
  };

  const renderView = () => {
    // If a recipe is selected, show detail view immediately, overriding main views
    if (selectedRecipe) {
        return (
            <RecipeDetailView 
                recipe={selectedRecipe} 
                onBack={() => setSelectedRecipe(null)} 
                toggleFavorite={toggleRecipeFavorite}
            />
        );
    }

    switch(currentView) {
      case 'ingredients':
        return <IngredientView ingredients={ingredients} toggleIngredient={toggleIngredient} onGoToRecipes={() => setCurrentView('recipes')} />;
      case 'recipes':
        return <RecipeListView recipes={recipes} toggleFavorite={toggleRecipeFavorite} onRecipeClick={setSelectedRecipe} />;
      case 'shopping':
        return <ShoppingListView items={shoppingItems} toggleItem={toggleShoppingItem} onClearChecked={clearCheckedShoppingItems} />;
      case 'profile':
        return <ProfileView />;
      default:
        return <IngredientView ingredients={ingredients} toggleIngredient={toggleIngredient} onGoToRecipes={() => setCurrentView('recipes')} />;
    }
  };

  return (
    <div className="relative mx-auto flex h-full max-h-screen w-full max-w-md flex-col overflow-hidden bg-background-light shadow-2xl">
      {/* Global Disclaimer Watermark */}
      <div className="pointer-events-none absolute top-1/2 right-2 z-[60] -translate-y-1/2 opacity-20 mix-blend-multiply">
          <span className="writing-vertical-rl text-[10px] font-serif text-ink tracking-[0.5em] border-l border-ink/20 pl-1 py-4">
              内容仅供参考
          </span>
      </div>

      {renderView()}

      {/* Bottom Navigation (Sticky) - Hide when in detail view */}
      {!selectedRecipe && (
        <nav className="absolute bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-stone-200 pb-safe pt-2">
           {/* Decorative Top Border */}
           <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-stone-200 to-transparent"></div>
           
           <div className="flex justify-between items-center px-4 pb-4">
              {/* Ingredients Tab */}
              <button 
                  onClick={() => setCurrentView('ingredients')}
                  className={`flex flex-col items-center gap-1 p-2 transition-colors group w-16
                  ${currentView === 'ingredients' ? 'text-primary-light' : 'text-stone-400 hover:text-stone-600'}`}
              >
                  <span className={`material-symbols-outlined text-[24px] ${currentView === 'ingredients' ? 'filled' : ''}`}>nutrition</span>
                  <span className="text-[10px] font-medium font-serif tracking-widest">食材</span>
              </button>

              {/* Recipes Tab */}
              <button 
                  onClick={() => setCurrentView('recipes')}
                  className={`flex flex-col items-center gap-1 p-2 transition-colors group w-16
                  ${currentView === 'recipes' ? 'text-primary-light' : 'text-stone-400 hover:text-stone-600'}`}
              >
                  <span className={`material-symbols-outlined text-[24px] ${currentView === 'recipes' ? 'filled' : ''}`}>menu_book</span>
                  <span className="text-[10px] font-medium font-serif tracking-widest">食谱</span>
              </button>

              {/* Center FAB (Add) */}
              <div className="relative -top-5">
                  <button 
                    onClick={() => setCurrentView('ingredients')}
                    className="w-14 h-14 rounded-full bg-primary-light text-white flex items-center justify-center shadow-lg shadow-primary-light/30 transform hover:scale-105 active:scale-95 transition-transform border-4 border-white"
                  >
                      <span className="material-symbols-outlined text-[28px]">add</span>
                  </button>
              </div>

              {/* Shopping Tab */}
              <button 
                  onClick={() => setCurrentView('shopping')}
                  className={`flex flex-col items-center gap-1 p-2 transition-colors group w-16
                  ${currentView === 'shopping' ? 'text-primary-light' : 'text-stone-400 hover:text-stone-600'}`}
              >
                  <span className={`material-symbols-outlined text-[24px] ${currentView === 'shopping' ? 'filled' : ''}`}>calendar_today</span>
                  <span className="text-[10px] font-medium font-serif tracking-widest">清单</span>
              </button>

              {/* Profile Tab */}
              <button 
                  onClick={() => setCurrentView('profile')}
                  className={`flex flex-col items-center gap-1 p-2 transition-colors group w-16
                  ${currentView === 'profile' ? 'text-primary-light' : 'text-stone-400 hover:text-stone-600'}`}
              >
                  <span className={`material-symbols-outlined text-[24px] ${currentView === 'profile' ? 'filled' : ''}`}>person</span>
                  <span className="text-[10px] font-medium font-serif tracking-widest">吾身</span>
              </button>
           </div>
        </nav>
      )}
    </div>
  );
};

export default App;
