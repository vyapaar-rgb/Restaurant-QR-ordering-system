import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Smartphone, ChefHat, ShieldCheck, ChevronDown, ChevronUp, QrCode } from 'lucide-react';

export const SystemSwitcher: React.FC = () => {
  const { currentView, setCurrentView, tableNumber, switchTable } = useApp();
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-slate-900 text-white border-b border-slate-800 text-xs py-1.5 px-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        {/* System branding & View Mode Badges */}
        <div className="flex items-center gap-1.5 sm:gap-3 flex-wrap">
          <span className="font-mono font-black text-brand-orange text-[11px] hidden sm:inline">
            🥟 DEMO MOMOS
          </span>

          <div className="flex items-center bg-slate-800 p-0.5 rounded-lg border border-slate-700">
            {/* View 1: Customer Mobile Menu */}
            <button
              onClick={() => setCurrentView('customer')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-bold text-[11px] transition ${
                currentView === 'customer'
                  ? 'bg-brand-red text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Customer QR Menu</span>
            </button>

            {/* View 2: KDS */}
            <button
              onClick={() => setCurrentView('kds')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-bold text-[11px] transition ${
                currentView === 'kds'
                  ? 'bg-orange-500 text-slate-950 font-black shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ChefHat className="w-3.5 h-3.5" />
              <span>Kitchen KDS</span>
            </button>

            {/* View 3: Admin & Billing */}
            <button
              onClick={() => setCurrentView('admin')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-bold text-[11px] transition ${
                currentView === 'admin'
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin & Billing</span>
            </button>
          </div>
        </div>

        {/* Right side: Quick Table Selector for previewing any table */}
        <div className="flex items-center gap-2">
          {currentView === 'customer' && (
            <div className="flex items-center gap-1.5 bg-slate-800 px-2 py-0.5 rounded-md border border-slate-700 text-[11px]">
              <QrCode className="w-3 h-3 text-brand-orange" />
              <span className="text-slate-400 font-semibold hidden md:inline">Viewing Table:</span>
              <select
                value={tableNumber}
                onChange={(e) => switchTable(e.target.value)}
                className="bg-transparent text-white font-bold focus:outline-none cursor-pointer"
              >
                {Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(2, '0')).map(num => (
                  <option key={num} value={num} className="bg-slate-900 text-white">
                    Table {num}
                  </option>
                ))}
              </select>
            </div>
          )}

          <span className="text-[10px] text-emerald-400 font-mono hidden lg:inline">
            ● In-Store Live
          </span>
        </div>
      </div>
    </div>
  );
};
