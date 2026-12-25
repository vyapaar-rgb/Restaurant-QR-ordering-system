import React, { useState } from 'react';
import { Product, OrderCustomization } from '../../types';
import { useApp } from '../../context/AppContext';
import { Plus, Flame, Clock, Sparkles } from 'lucide-react';
import { CustomizationModal } from './CustomizationModal';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useApp();
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);

  const handleAddClick = () => {
    // If dish has customizable options (half portion, spice levels, or addons), open modal
    if (product.hasHalfPortion || product.isAvailable) {
      setIsCustomizeOpen(true);
    }
  };

  const handleConfirmCustomization = (prod: Product, qty: number, customization: OrderCustomization) => {
    addToCart(prod, qty, customization);
  };

  return (
    <>
      <div className={`bg-white rounded-2xl border border-stone-200/80 p-3 sm:p-4 shadow-sm hover:shadow-md transition flex gap-3 sm:gap-4 relative overflow-hidden ${
        !product.isAvailable ? 'opacity-60 grayscale-[40%]' : ''
      }`}>
        {/* Left / Info Section */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            {/* Veg / Non-Veg indicator & Tags */}
            <div className="flex items-center gap-1.5 mb-1.5 flex-wrap">
              <span className={`w-3.5 h-3.5 border flex items-center justify-center p-0.5 rounded-[2px] flex-shrink-0 ${
                product.isVeg ? 'border-emerald-600' : 'border-red-600'
              }`}>
                <span className={`w-2 h-2 rounded-full ${
                  product.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                }`} />
              </span>

              {product.tag && (
                <span className="text-[10px] font-black uppercase tracking-wider bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded">
                  {product.tag}
                </span>
              )}

              {product.spiceLevel && (
                <span className="text-[10px] font-bold text-stone-500 bg-stone-100 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                  <Flame className="w-2.5 h-2.5 text-brand-red" />
                  {product.spiceLevel}
                </span>
              )}
            </div>

            {/* Title & Description */}
            <h3 className="font-extrabold text-stone-900 text-sm sm:text-base leading-snug line-clamp-1">
              {product.name}
            </h3>
            <p className="text-xs text-stone-500 line-clamp-2 mt-1 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Pricing & Pieces */}
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-base sm:text-lg font-black text-brand-charcoal">
              ₹{product.price}
            </span>
            {product.hasHalfPortion && product.halfPrice && (
              <span className="text-xs text-stone-500 font-semibold">
                (Half ₹{product.halfPrice})
              </span>
            )}
            {product.pieces && (
              <span className="text-[11px] text-stone-400 font-medium">
                • {product.pieces}
              </span>
            )}
          </div>
        </div>

        {/* Right / Photo & Action */}
        <div className="w-24 sm:w-28 flex flex-col items-center justify-between flex-shrink-0">
          <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-stone-100 shadow-inner">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />
            {product.prepTime && (
              <div className="absolute bottom-1 left-1 bg-black/70 backdrop-blur text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1">
                <Clock className="w-2.5 h-2.5 text-brand-orange" />
                {product.prepTime}
              </div>
            )}
          </div>

          {/* Add Button */}
          <div className="w-full mt-2">
            {product.isAvailable ? (
              <button
                type="button"
                onClick={handleAddClick}
                className="w-full bg-red-50 hover:bg-brand-red text-brand-red hover:text-white border border-brand-red/30 hover:border-brand-red font-black text-xs py-1.5 rounded-xl transition shadow-sm active:scale-95 flex items-center justify-center gap-1"
              >
                <span>ADD</span>
                <Plus className="w-3.5 h-3.5" />
              </button>
            ) : (
              <div className="w-full text-center text-[11px] font-bold text-stone-400 bg-stone-100 py-1.5 rounded-xl border border-stone-200 cursor-not-allowed">
                Sold Out
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Customization modal */}
      <CustomizationModal
        product={product}
        isOpen={isCustomizeOpen}
        onClose={() => setIsCustomizeOpen(false)}
        onAddToCart={handleConfirmCustomization}
      />
    </>
  );
};
