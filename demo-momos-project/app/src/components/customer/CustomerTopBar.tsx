import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ShoppingBag, Bell, Utensils, ShieldCheck, Sparkles, ReceiptText } from 'lucide-react';

export const CustomerTopBar: React.FC = () => {
  const {
    tableNumber,
    isTableValidated,
    cart,
    cartGrandTotal,
    setIsCartDrawerOpen,
    setIsWaiterModalOpen,
    setIsTrackingOpen,
    sessionOrders,
    sessionBill,
    settings
  } = useApp();

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const activeOrdersCount = sessionOrders.filter(o => o.status !== 'CANCELLED' && o.status !== 'SERVED').length;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-brand-orange/20 shadow-sm">
      <div className="max-w-4xl mx-auto px-4 py-2.5 flex items-center justify-between gap-2">
        {/* Brand & Table Badge */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-red to-brand-orange flex items-center justify-center text-white font-bold text-lg shadow-md border-2 border-white flex-shrink-0">
            🥟
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-base tracking-tight text-brand-charcoal">
                {settings?.brandName || 'DEMO MOMOS'}
              </span>
              <span className="text-[10px] bg-brand-red/10 text-brand-red font-bold px-1.5 py-0.5 rounded uppercase">
                Dine-In
              </span>
            </div>

            {/* Table Identification Badge */}
            <div className="flex items-center gap-1.5 text-xs text-stone-600 font-medium">
              <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-900 border border-amber-200 px-2 py-0.5 rounded-full font-bold">
                <Utensils className="w-3 h-3 text-brand-red" />
                Table {tableNumber}
              </span>
              {isTableValidated ? (
                <span className="inline-flex items-center gap-0.5 text-[11px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-semibold">
                  <ShieldCheck className="w-3 h-3" />
                  Verified QR
                </span>
              ) : (
                <span className="text-[10px] text-amber-700 bg-amber-100 px-1 rounded">
                  Demo Mode
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons: Call Waiter, My Tab & Cart */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Call Waiter Bell */}
          <button
            onClick={() => setIsWaiterModalOpen(true)}
            title="Request Waiter Assistance"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-stone-100 hover:bg-amber-100 text-stone-700 hover:text-amber-900 text-xs font-semibold transition border border-stone-200 active:scale-95"
          >
            <Bell className="w-4 h-4 text-brand-orange animate-bounce-subtle" />
            <span className="hidden sm:inline">Assistance</span>
          </button>

          {/* Table Tab / Live Orders Tracker */}
          {sessionOrders.length > 0 && (
            <button
              onClick={() => setIsTrackingOpen(true)}
              className="relative flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold border border-amber-300 transition active:scale-95"
            >
              <ReceiptText className="w-4 h-4 text-amber-700" />
              <span>Table Tab</span>
              {activeOrdersCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-brand-red text-white text-[10px] font-black flex items-center justify-center animate-pulse">
                  {activeOrdersCount}
                </span>
              )}
            </button>
          )}

          {/* Cart Floating / Sticky Pill */}
          <button
            onClick={() => setIsCartDrawerOpen(true)}
            className="relative flex items-center gap-2 bg-gradient-to-r from-brand-red to-orange-600 hover:from-red-700 hover:to-orange-700 text-white px-3 py-1.5 rounded-full shadow-md font-bold text-xs transition active:scale-95"
          >
            <div className="relative">
              <ShoppingBag className="w-4 h-4" />
              {totalCartItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-amber-400 text-stone-900 font-black text-[10px] w-4 h-4 rounded-full flex items-center justify-center shadow">
                  {totalCartItems}
                </span>
              )}
            </div>
            <span>
              {totalCartItems > 0 ? `₹${cartGrandTotal}` : 'Cart'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
