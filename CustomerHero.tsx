import React from 'react';
import { useApp } from '../../context/AppContext';
import { Search, Flame, Tag, Wifi } from 'lucide-react';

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
    <section className="bg-[#FFF9F1] border-b border-stone-200/80 px-4 pt-5 pb-6">
      <div className="max-w-4xl mx-auto space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-[#8F261F] text-white px-3 py-1 rounded-full">
                <Flame className="w-3 h-3" />
                Table #{tableNumber}
              </span>
              <span className="text-xs text-stone-500 font-medium">
                {currentTable?.section || 'Main Dining Hall'}
              </span>
            </div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#A45A36] mb-1">
              Freshly made · Just for you
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#28231F] tracking-tight leading-tight">
              Welcome to <span className="text-[#9B3026]">{settings?.brandName || 'Demo Momos'}</span>
            </h1>
            <p className="text-sm text-stone-600 mt-2 max-w-xl leading-relaxed">
              Explore the menu, choose your favourites and order right from your table.
            </p>
            <a
              href={`https://wa.me/91${(settings?.whatsapp || '7838956429').replace(/\D/g, '').slice(-10)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:text-emerald-900 mt-3 transition-colors"
            >
              <span>💬</span>
              WhatsApp: {settings?.whatsapp || '7838956429'}
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          {activeRounds > 0 && sessionBill && (
            <button
              type="button"
              onClick={() => setIsTrackingOpen(true)}
              className="text-left bg-white border border-amber-200 rounded-2xl px-4 py-3 shadow-sm hover:shadow-md hover:border-amber-300 transition-all sm:min-w-[190px]"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 block">
                Your table bill · {activeRounds} {activeRounds === 1 ? 'Round' : 'Rounds'}
              </span>
              <span className="text-lg font-extrabold text-stone-900 block mt-1">
                ₹{sessionBill.grandTotal}
              </span>
              <span className="text-xs font-semibold text-[#9B3026] mt-1 inline-block">
                View order details →
              </span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="flex items-center gap-2.5 bg-white border border-[#E9D8CC] text-[#8F261F] px-3.5 py-3 rounded-xl text-xs">
            <span className="w-8 h-8 rounded-lg bg-[#FFF0E8] flex items-center justify-center flex-shrink-0">
              <Tag className="w-4 h-4" />
            </span>
            <span className="font-medium">Enjoy <strong className="font-extrabold">10% OFF</strong> with code <strong className="underline underline-offset-2">DEMO10</strong></span>
          </div>
          <div className="flex items-center gap-2.5 bg-white border border-stone-200 text-stone-700 px-3.5 py-3 rounded-xl text-xs">
            <span className="w-8 h-8 rounded-lg bg-stone-100 flex items-center justify-center flex-shrink-0">
              <Wifi className="w-4 h-4 text-[#A45A36]" />
            </span>
            <span className="font-medium flex-1 min-w-0">Guest Wi-Fi <strong className="text-stone-900">{settings?.wifiSsid || 'Demo_Momos_Guest'}</strong></span>
            <span className="text-[11px] font-mono bg-stone-50 px-2 py-1 rounded-md border border-stone-200">{settings?.wifiPass || 'hotmomos'}</span>
          </div>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search momos, noodles, burgers and more..."
            className="w-full pl-11 pr-10 py-3 rounded-xl border border-stone-200 bg-white text-stone-900 placeholder:text-stone-400 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[#B65A43]/25 focus:border-[#B65A43] transition"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-stone-500 hover:text-stone-800 bg-stone-100 rounded-full w-6 h-6 flex items-center justify-center"
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
