import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Flame,
  Sparkles,
  Zap,
  FlameKindling,
  Utensils,
  Leaf,
  Soup,
  UtensilsCrossed,
  Cookie,
  Sandwich,
  GlassWater,
  Gift
} from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
  'steamed-momos': <Flame className="w-3.5 h-3.5 text-orange-500" />,
  'fried-momos': <Sparkles className="w-3.5 h-3.5 text-amber-500" />,
  'kurkure-momos': <Zap className="w-3.5 h-3.5 text-yellow-500" />,
  'tandoori-momos': <FlameKindling className="w-3.5 h-3.5 text-red-600" />,
  'paneer-momos': <Utensils className="w-3.5 h-3.5 text-emerald-600" />,
  'veg-momos': <Leaf className="w-3.5 h-3.5 text-green-600" />,
  'chinese-food': <Soup className="w-3.5 h-3.5 text-red-500" />,
  'noodles': <UtensilsCrossed className="w-3.5 h-3.5 text-orange-600" />,
  'spring-rolls': <Cookie className="w-3.5 h-3.5 text-amber-600" />,
  'burgers': <Sandwich className="w-3.5 h-3.5 text-yellow-600" />,
  'beverages': <GlassWater className="w-3.5 h-3.5 text-blue-500" />,
  'combos': <Gift className="w-3.5 h-3.5 text-purple-600" />
};

export const CategoryPills: React.FC = () => {
  const { categories, selectedCategory, setSelectedCategory, isVegOnly, setIsVegOnly } = useApp();

  return (
    <div className="sticky top-[61px] z-30 bg-white/95 backdrop-blur border-b border-stone-200 py-2.5 px-4 shadow-sm">
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
        {/* Category horizontal scroll list */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth py-0.5">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition ${
              selectedCategory === 'all'
                ? 'bg-brand-red text-white shadow-sm'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            All Menu
          </button>

          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition ${
                selectedCategory === cat.id
                  ? 'bg-brand-red text-white shadow-sm'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {ICON_MAP[cat.id] || <Utensils className="w-3.5 h-3.5 text-stone-500" />}
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Veg-Only Switch */}
        <div className="flex-shrink-0 flex items-center gap-1.5 pl-2 border-l border-stone-200">
          <button
            onClick={() => setIsVegOnly(!isVegOnly)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-extrabold border transition ${
              isVegOnly
                ? 'bg-emerald-50 text-emerald-800 border-emerald-400 ring-2 ring-emerald-200'
                : 'bg-stone-50 text-stone-600 border-stone-300 hover:bg-stone-100'
            }`}
            title="Toggle Pure Veg Only"
          >
            <div className="w-3.5 h-3.5 border border-emerald-600 flex items-center justify-center p-0.5 rounded-[2px] bg-white">
              <div className="w-2 h-2 rounded-full bg-emerald-600" />
            </div>
            <span className="hidden sm:inline">Pure Veg</span>
          </button>
        </div>
      </div>
    </div>
  );
};
