import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { CustomerTopBar } from './CustomerTopBar';
import { TableSecurityBanner } from './TableSecurityBanner';
import { CustomerHero } from './CustomerHero';
import { CategoryPills } from './CategoryPills';
import { ProductCard } from './ProductCard';
import { CustomerCartDrawer } from './CustomerCartDrawer';
import { LiveOrderTrackerModal } from './LiveOrderTrackerModal';
import { WaiterCallModal } from './WaiterCallModal';
import { Utensils, Sparkles, ShoppingBag } from 'lucide-react';

export const CustomerView: React.FC = () => {
  const {
    products,
    categories,
    selectedCategory,
    searchQuery,
    isVegOnly,
    cart,
    cartGrandTotal,
    setIsCartDrawerOpen,
    settings
  } = useApp();

  const totalCartCount = cart.reduce((s, it) => s + it.quantity, 0);

  // Filter products
  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedCategory && selectedCategory !== 'all') {
      list = list.filter(p => p.category === selectedCategory);
    }

    if (isVegOnly) {
      list = list.filter(p => p.isVeg);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    return list;
  }, [products, selectedCategory, isVegOnly, searchQuery]);

  // Group by category if "all" is selected and no search
  const isAllView = selectedCategory === 'all' && !searchQuery.trim();

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-brand-charcoal flex flex-col pb-24">
      {/* Pinned Top Bar */}
      <CustomerTopBar />

      {/* Security Verification Banner */}
      <TableSecurityBanner />

      {/* Hero & Greeting */}
      <CustomerHero />

      {/* Category Pills & Veg Filter */}
      <CategoryPills />

      {/* Products Display */}
      <main className="max-w-4xl mx-auto px-4 py-6 w-full flex-1">
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center space-y-2">
            <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-3xl mx-auto mb-2">
              🔍
            </div>
            <h3 className="font-extrabold text-stone-800 text-base">
              No dishes found
            </h3>
            <p className="text-xs text-stone-500 max-w-xs mx-auto">
              We couldn't find matches for "{searchQuery}". Try searching for Steamed Momos, Kurkure, or Noodles.
            </p>
          </div>
        ) : isAllView ? (
          // Grouped by Category
          <div className="space-y-8">
            {categories.map(cat => {
              const catProducts = filteredProducts.filter(p => p.category === cat.id);
              if (catProducts.length === 0) return null;

              return (
                <section key={cat.id} id={cat.id} className="space-y-3">
                  <div className="border-b border-stone-200 pb-2 flex items-baseline justify-between">
                    <div>
                      <h2 className="text-lg font-black text-stone-900 tracking-tight">
                        {cat.name}
                      </h2>
                      {cat.description && (
                        <p className="text-xs text-stone-500 line-clamp-1">
                          {cat.description}
                        </p>
                      )}
                    </div>
                    <span className="text-[11px] font-bold text-stone-400">
                      {catProducts.length} {catProducts.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                    {catProducts.map(prod => (
                      <ProductCard key={prod.id} product={prod} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          // Flat list (searched or specific category)
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-stone-500 font-bold">
              <span>Showing {filteredProducts.length} dishes</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              {filteredProducts.map(prod => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Compact Demo Footer */}
      <footer className="max-w-4xl mx-auto px-4 pt-6 pb-4 w-full text-center border-t border-stone-200/80 text-xs text-stone-500 space-y-1.5">
        <div className="font-black text-stone-800">
          🥟 {settings?.brandName || 'Demo Momos'} <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded uppercase ml-1">Demo</span>
        </div>
        <p className="text-[11px]">Smart QR Code In-Store Table Ordering System</p>
        <div>
          <a
            href={`https://wa.me/91${(settings?.whatsapp || '7838956429').replace(/\D/g, '').slice(-10)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-bold text-emerald-700 hover:text-emerald-800 underline underline-offset-2"
          >
            WhatsApp: +91 {(settings?.whatsapp || '7838956429').replace(/\D/g, '').slice(-10)}
          </a>
        </div>
      </footer>

      {/* Floating Bottom Cart Bar (Mobile friendly) */}
      {totalCartCount > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-40 max-w-md mx-auto animate-bounce-subtle">
          <button
            onClick={() => setIsCartDrawerOpen(true)}
            className="w-full bg-gradient-to-r from-brand-red to-orange-600 hover:from-red-700 hover:to-orange-700 text-white p-3.5 rounded-2xl shadow-xl flex items-center justify-between transition active:scale-98 font-black text-sm"
          >
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 text-white" />
              </div>
              <span>{totalCartCount} {totalCartCount === 1 ? 'item' : 'items'} in Table Cart</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-base font-extrabold">₹{cartGrandTotal}</span>
              <span className="text-xs bg-white text-brand-red px-2 py-1 rounded-lg font-black uppercase">
                View Cart →
              </span>
            </div>
          </button>
        </div>
      )}

      {/* Cart Drawer */}
      <CustomerCartDrawer />

      {/* Live Order Tracker Modal */}
      <LiveOrderTrackerModal />

      {/* Waiter Call Assistance Modal */}
      <WaiterCallModal />
    </div>
  );
};
