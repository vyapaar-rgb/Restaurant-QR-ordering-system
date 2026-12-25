import React, { useState, useEffect } from 'react';
import { Product, ProductAddon, OrderCustomization, PortionType, SpiceLevel } from '../../types';
import { X, Plus, Minus, Flame, Sparkles, Check, Info } from 'lucide-react';

interface CustomizationModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, customization: OrderCustomization) => void;
}

const DEFAULT_CHUTNEY_ADDONS: ProductAddon[] = [
  { id: 'chutney-garlic', name: 'Extra Fiery Garlic Chutney', price: 15 },
  { id: 'dip-mayo', name: 'Creamy Spiced Mayo Dip', price: 20 },
  { id: 'chutney-mint', name: 'Fresh Mint Coriander Chutney', price: 15 },
  { id: 'dip-jhol', name: 'Himalayan Sesame Jhol Soup Dip', price: 25 }
];

const DEFAULT_TOPPING_ADDONS: ProductAddon[] = [
  { id: 'top-cheese', name: 'Melted Mozzarella Cheese Layer', price: 30 },
  { id: 'top-peri', name: 'Crispy Peri-Peri Dust & Flakes', price: 15 },
  { id: 'top-onion', name: 'Caramelized Crispy Fried Onions', price: 15 }
];

export const CustomizationModal: React.FC<CustomizationModalProps> = ({
  product,
  isOpen,
  onClose,
  onAddToCart
}) => {
  if (!isOpen || !product) return null;

  const [portion, setPortion] = useState<PortionType>('Full');
  const [spiceLevel, setSpiceLevel] = useState<SpiceLevel>('Medium');
  const [selectedAddons, setSelectedAddons] = useState<ProductAddon[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);

  // Reset states when opening for a new product
  useEffect(() => {
    setPortion('Full');
    setSpiceLevel('Medium');
    setSelectedAddons([]);
    setSpecialInstructions('');
    setQuantity(1);
  }, [product]);

  // Compute unit price
  const basePrice = (portion === 'Half' && product.halfPrice) ? product.halfPrice : product.price;
  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const unitPrice = basePrice + addonsTotal;
  const grandTotal = unitPrice * quantity;

  const toggleAddon = (addon: ProductAddon) => {
    setSelectedAddons(prev => {
      const exists = prev.some(a => a.id === addon.id);
      if (exists) {
        return prev.filter(a => a.id !== addon.id);
      } else {
        return [...prev, addon];
      }
    });
  };

  const handleConfirm = () => {
    const customization: OrderCustomization = {
      portion,
      portionPriceAddon: 0,
      spiceLevel,
      addons: selectedAddons,
      specialInstructions: specialInstructions.trim()
    };
    onAddToCart(product, quantity, customization);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-slide-up">
        {/* Header */}
        <div className="relative p-4 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div className="flex items-center gap-3">
            <img
              src={product.image}
              alt={product.name}
              className="w-12 h-12 rounded-xl object-cover border border-stone-200 shadow-sm"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <span className={`w-3.5 h-3.5 border flex items-center justify-center p-0.5 rounded-[2px] ${
                  product.isVeg ? 'border-emerald-600' : 'border-red-600'
                }`}>
                  <span className={`w-2 h-2 rounded-full ${
                    product.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                  }`} />
                </span>
                <h3 className="font-extrabold text-stone-900 text-sm sm:text-base leading-tight">
                  {product.name}
                </h3>
              </div>
              <p className="text-xs text-stone-500 font-medium">
                Customize your preparation & portion
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-600 flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
          {/* 1. Portion Choice (Half / Full) */}
          {product.hasHalfPortion && product.halfPrice && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-black uppercase tracking-wider text-stone-700">
                  Select Portion Size
                </label>
                <span className="text-[11px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded font-bold">
                  Required
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPortion('Full')}
                  className={`p-3 rounded-xl border text-left transition flex items-center justify-between ${
                    portion === 'Full'
                      ? 'border-brand-red bg-red-50/70 ring-2 ring-brand-red/30'
                      : 'border-stone-200 bg-stone-50 hover:bg-stone-100'
                  }`}
                >
                  <div>
                    <span className="font-bold text-sm text-stone-900 block">
                      Full Plate
                    </span>
                    <span className="text-xs text-stone-500">
                      {product.pieces || '8 Pieces'}
                    </span>
                  </div>
                  <span className="font-black text-sm text-brand-red">
                    ₹{product.price}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setPortion('Half')}
                  className={`p-3 rounded-xl border text-left transition flex items-center justify-between ${
                    portion === 'Half'
                      ? 'border-brand-red bg-red-50/70 ring-2 ring-brand-red/30'
                      : 'border-stone-200 bg-stone-50 hover:bg-stone-100'
                  }`}
                >
                  <div>
                    <span className="font-bold text-sm text-stone-900 block">
                      Half Plate
                    </span>
                    <span className="text-xs text-stone-500">
                      4 Pieces
                    </span>
                  </div>
                  <span className="font-black text-sm text-brand-red">
                    ₹{product.halfPrice}
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* 2. Spice Level Selection */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-wider text-stone-700">
                Spice Level Preference
              </label>
              <span className="text-[11px] text-stone-500 font-medium">
                Choose your heat
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(['Mild', 'Medium', 'Extra Spicy 🔥'] as SpiceLevel[]).map(lvl => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSpiceLevel(lvl)}
                  className={`py-2 px-2 rounded-xl border text-center text-xs font-bold transition flex flex-col items-center justify-center gap-1 ${
                    spiceLevel === lvl
                      ? 'border-brand-red bg-red-50 text-brand-red ring-2 ring-brand-red/20'
                      : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  <span>{lvl}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Extra Chutneys & Dips */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-wider text-stone-700">
                Extra Chutneys & Dips (Optional)
              </label>
              <span className="text-[11px] text-stone-500 font-medium">Add to taste</span>
            </div>
            <div className="space-y-1.5">
              {DEFAULT_CHUTNEY_ADDONS.map(addon => {
                const isSelected = selectedAddons.some(a => a.id === addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon)}
                    className={`w-full p-2.5 rounded-xl border text-left text-xs transition flex items-center justify-between ${
                      isSelected
                        ? 'border-brand-orange bg-orange-50/80 font-bold text-stone-900'
                        : 'border-stone-200 bg-white hover:bg-stone-50 text-stone-700'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-4 h-4 rounded border flex items-center justify-center ${
                        isSelected ? 'bg-brand-red border-brand-red text-white' : 'border-stone-300 bg-white'
                      }`}>
                        {isSelected && <Check className="w-3 h-3" />}
                      </div>
                      <span>{addon.name}</span>
                    </div>
                    <span className="font-extrabold text-stone-900">+₹{addon.price}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Extra Toppings */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black uppercase tracking-wider text-stone-700">
                Extra Toppings (Optional)
              </label>
              <span className="text-[11px] text-stone-500 font-medium">Custom crunch</span>
            </div>
            <div className="space-y-1.5">
              {DEFAULT_TOPPING_ADDONS.map(addon => {
                const isSelected = selectedAddons.some(a => a.id === addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon)}
                    className={`w-full p-2.5 rounded-xl border text-left text-xs transition flex items-center justify-between ${
                      isSelected
                        ? 'border-brand-orange bg-orange-50/80 font-bold text-stone-900'
                        : 'border-stone-200 bg-white hover:bg-stone-50 text-stone-700'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-4 h-4 rounded border flex items-center justify-center ${
                        isSelected ? 'bg-brand-red border-brand-red text-white' : 'border-stone-300 bg-white'
                      }`}>
                        {isSelected && <Check className="w-3 h-3" />}
                      </div>
                      <span>{addon.name}</span>
                    </div>
                    <span className="font-extrabold text-stone-900">+₹{addon.price}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5. Special Cooking Instructions */}
          <div className="space-y-1.5">
            <label className="text-xs font-black uppercase tracking-wider text-stone-700 block">
              Special Kitchen Instructions
            </label>
            <input
              type="text"
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="e.g. Extra steamed, no raw onion, less salt..."
              maxLength={120}
              className="w-full px-3 py-2 text-xs rounded-xl border border-stone-300 focus:outline-none focus:ring-1 focus:ring-brand-red"
            />
          </div>
        </div>

        {/* Footer: Quantity Stepper & Add Button */}
        <div className="p-4 bg-stone-50 border-t border-stone-200 flex items-center justify-between gap-3">
          {/* Quantity Stepper */}
          <div className="flex items-center border border-stone-300 bg-white rounded-xl overflow-hidden shadow-sm">
            <button
              type="button"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
              className="px-3 py-2 text-stone-600 hover:bg-stone-100 disabled:opacity-40 transition"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="px-3 py-2 font-black text-sm text-stone-900 min-w-[36px] text-center">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity(quantity + 1)}
              className="px-3 py-2 text-stone-600 hover:bg-stone-100 transition"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Add to Order Button */}
          <button
            type="button"
            onClick={handleConfirm}
            className="flex-1 bg-gradient-to-r from-brand-red to-orange-600 hover:from-red-700 hover:to-orange-700 text-white py-2.5 px-4 rounded-xl font-black text-sm shadow-md flex items-center justify-between transition active:scale-95"
          >
            <span>Add to Order</span>
            <span>₹{grandTotal}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
