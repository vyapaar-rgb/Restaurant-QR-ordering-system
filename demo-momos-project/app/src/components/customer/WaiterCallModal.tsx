import React from 'react';
import { useApp } from '../../context/AppContext';
import { X, Bell, Droplets, Flame, Receipt, UserCheck } from 'lucide-react';

export const WaiterCallModal: React.FC = () => {
  const { isWaiterModalOpen, setIsWaiterModalOpen, tableNumber, requestWaiterService } = useApp();

  if (!isWaiterModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl p-5 shadow-2xl overflow-hidden animate-slide-up space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center">
              <Bell className="w-4 h-4 text-brand-orange" />
            </div>
            <div>
              <h3 className="font-black text-stone-900 text-base">
                Table {tableNumber} Assistance
              </h3>
              <p className="text-xs text-stone-500">
                Tap to notify your floor captain or server
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsWaiterModalOpen(false)}
            className="w-8 h-8 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-600 flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Action Grid */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => requestWaiterService('call')}
            className="p-4 rounded-2xl border border-stone-200 bg-stone-50 hover:bg-amber-50 hover:border-amber-300 transition text-left flex flex-col justify-between group active:scale-95"
          >
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-2 group-hover:scale-110 transition">
              <UserCheck className="w-5 h-5 text-amber-700" />
            </div>
            <div>
              <span className="font-extrabold text-xs sm:text-sm text-stone-900 block">
                Call Waiter
              </span>
              <span className="text-[10px] text-stone-500">
                Staff will visit your table
              </span>
            </div>
          </button>

          <button
            onClick={() => requestWaiterService('water')}
            className="p-4 rounded-2xl border border-stone-200 bg-stone-50 hover:bg-blue-50 hover:border-blue-300 transition text-left flex flex-col justify-between group active:scale-95"
          >
            <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center mb-2 group-hover:scale-110 transition">
              <Droplets className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <span className="font-extrabold text-xs sm:text-sm text-stone-900 block">
                Drinking Water
              </span>
              <span className="text-[10px] text-stone-500">
                Fresh glasses & bottle
              </span>
            </div>
          </button>

          <button
            onClick={() => requestWaiterService('chutney')}
            className="p-4 rounded-2xl border border-stone-200 bg-stone-50 hover:bg-red-50 hover:border-red-300 transition text-left flex flex-col justify-between group active:scale-95"
          >
            <div className="w-9 h-9 rounded-xl bg-red-100 text-red-800 flex items-center justify-center mb-2 group-hover:scale-110 transition">
              <Flame className="w-5 h-5 text-brand-red" />
            </div>
            <div>
              <span className="font-extrabold text-xs sm:text-sm text-stone-900 block">
                Extra Chutney / Dip
              </span>
              <span className="text-[10px] text-stone-500">
                Fiery red & mint dip
              </span>
            </div>
          </button>

          <button
            onClick={() => requestWaiterService('bill')}
            className="p-4 rounded-2xl border border-stone-200 bg-stone-50 hover:bg-emerald-50 hover:border-emerald-300 transition text-left flex flex-col justify-between group active:scale-95"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-2 group-hover:scale-110 transition">
              <Receipt className="w-5 h-5 text-emerald-700" />
            </div>
            <div>
              <span className="font-extrabold text-xs sm:text-sm text-stone-900 block">
                Request Table Bill
              </span>
              <span className="text-[10px] text-stone-500">
                Ready to pay Cash / UPI
              </span>
            </div>
          </button>
        </div>

        <p className="text-[10px] text-stone-400 text-center">
          Our service team receives audio alerts immediately on their kitchen and billing dashboard.
        </p>
      </div>
    </div>
  );
};
