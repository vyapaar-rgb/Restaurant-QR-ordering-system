import React from 'react';
import { useApp } from '../../context/AppContext';
import { Search, Flame, Sparkles, Tag, Wifi } from 'lucide-react';

export const CustomerHero: React.FC = () => {
  const {
    tableNumber,
    currentTable,
    searchQuery,
    setSearchQuery,
    settings,
    sessionOrders,
    sessionBill,
    setIsTrackingOpen
  } = useApp();

  const activeRounds = sessionOrders.length;

  return (
    <div className="bg-gradient-to-b from-brand-cream to-white border-b border-brand-orange/10 px-4 pt-4 pb-6">
      <div className="max-w-4xl mx-auto space-y-4">
        {/* Welcome & Table Greeting */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider bg-brand-red text-white px-2 py-0.5 rounded-full shadow-sm">
                <Flame className="w-3 h-3 animate-pulse" />
                Table #{tableNumber}
              </span>
              <span className="text-xs text-stone-500 font-medium">
                {currentTable?.section || 'Main Dining Hall'}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-brand-charcoal tracking-tight mt-1">
              Welcome to <span className="text-brand-red">{settings?.brandName || 'Demo Momos'}</span>
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 font-medium">
              Demo QR-based in-store ordering menu. Customize your dishes & order right from your table!
            </p>
            <div className="mt-2 inline-flex items-center gap-2">
              <a
                href={`https://wa.me/91${(settings?.whatsapp || '7838956429').replace(/\D/g, '').slice(-10)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 px-2.5 py-1 rounded-full transition"
              >
                <span>💬 WhatsApp: {settings?.whatsapp || '7838956429'}</span>
              </a>
            </div>
          </div>

          {/* Table Tab Summary Card if orders exist */}
          {activeRounds > 0 && sessionBill && (
            <div
              onClick={() => setIsTrackingOpen(true)}
              className="cursor-pointer bg-white border border-amber-300 rounded-xl p-3 shadow-sm hover:shadow-md transition flex items-center justify-between gap-4"
            >
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700 block">
                  Active Dining Tab ({activeRounds} {activeRounds === 1 ? 'Round' : 'Rounds'})
                </span>
                <span className="text-base font-black text-stone-900">
                  Total: ₹{sessionBill.grandTotal}
                </span>
              </div>
              <span className="text-xs font-bold text-brand-red bg-red-50 hover:bg-red-100 px-2.5 py-1.5 rounded-lg border border-red-200">
                View Tab →
              </span>
            </div>
          )}
        </div>

        {/* Promo Bar / WiFi Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <div className="flex items-center gap-2 bg-gradient-to-r from-red-50 to-orange-50 border border-brand-red/20 text-brand-red px-3 py-2 rounded-xl font-bold">
            <Tag className="w-4 h-4 flex-shrink-0" />
            <span>Use code <span className="underline decoration-wavy">DEMO10</span> for 10% OFF on table orders!</span>
          </div>
          <div className="flex items-center justify-between bg-stone-50 border border-stone-200 text-stone-700 px-3 py-2 rounded-xl">
            <span className="flex items-center gap-1.5 font-medium">
              <Wifi className="w-3.5 h-3.5 text-brand-orange" />
              Free Guest Wi-Fi: <strong className="text-stone-900">{settings?.wifiSsid || 'Demo_Momos_Guest'}</strong>
            </span>
            <span className="text-[11px] font-mono bg-white px-1.5 py-0.5 rounded border border-stone-300">
              {settings?.wifiPass || 'hotmomos'}
            </span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search steamed, kurkure, noodles, burger, combos..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full border border-stone-300 bg-white text-stone-900 placeholder:text-stone-400 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-brand-red transition"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-stone-400 hover:text-stone-600 bg-stone-100 rounded-full w-5 h-5 flex items-center justify-center"
            >
              ×
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
