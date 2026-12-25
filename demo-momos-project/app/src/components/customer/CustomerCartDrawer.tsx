import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Plus, Minus, Trash2, Tag, Utensils, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export const CustomerCartDrawer: React.FC = () => {
  const {
    tableNumber,
    cart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    appliedCoupon,
    couponDiscount,
    applyCouponCode,
    removeCouponCode,
    cartSubtotal,
    cartTax,
    cartGrandTotal,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    placeOrder,
    activeTableSession
  } = useApp();

  const [couponInput, setCouponInput] = useState('');
  const [kitchenNotes, setKitchenNotes] = useState('');
  const [customerName, setCustomerName] = useState(activeTableSession?.customerName || '');
  const [customerPhone, setCustomerPhone] = useState(activeTableSession?.customerPhone || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isCartDrawerOpen) return null;

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const ok = await applyCouponCode(couponInput.trim().toUpperCase());
    if (ok) setCouponInput('');
  };

  const handlePlaceOrder = async () => {
    setErrorMsg('');
    setIsSubmitting(true);
    try {
      await placeOrder(kitchenNotes, customerName, customerPhone);
    } catch (err: any) {
      setErrorMsg(err.message || 'Could not place order. Please check with waiter.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full sm:max-w-md h-full flex flex-col shadow-2xl overflow-hidden animate-slide-left">
        {/* Header */}
        <div className="p-4 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-brand-red text-white flex items-center justify-center font-bold text-sm shadow-sm">
              <Utensils className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-black text-stone-900 text-base leading-tight">
                Your Table Cart
              </h2>
              <span className="text-xs text-amber-800 font-bold bg-amber-100 px-2 py-0.5 rounded-full inline-block mt-0.5">
                Dine-In • Table {tableNumber}
              </span>
            </div>
          </div>

          <button
            onClick={() => setIsCartDrawerOpen(false)}
            className="w-8 h-8 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-600 flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Cart Body */}
        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-3xl mb-3 shadow-inner">
              🥟
            </div>
            <h3 className="font-extrabold text-stone-900 text-base mb-1">
              Your cart is empty!
            </h3>
            <p className="text-xs text-stone-500 max-w-xs mb-4">
              Explore our freshly steamed momos, crispy kurkure snacks, and noodles to start your order.
            </p>
            <button
              onClick={() => setIsCartDrawerOpen(false)}
              className="bg-brand-red text-white text-xs font-bold px-4 py-2 rounded-xl shadow hover:bg-red-700 transition"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Items List */}
            <div className="space-y-3">
              {cart.map(item => (
                <div
                  key={item.cartItemId}
                  className="bg-stone-50 border border-stone-200 rounded-xl p-3 flex flex-col gap-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className={`w-3 h-3 border flex items-center justify-center p-0.5 rounded-[2px] ${
                          item.product.isVeg ? 'border-emerald-600' : 'border-red-600'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            item.product.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                          }`} />
                        </span>
                        <h4 className="font-bold text-xs sm:text-sm text-stone-900 leading-tight">
                          {item.product.name}
                        </h4>
                      </div>

                      {/* Customization Details */}
                      <div className="text-[11px] text-stone-500 mt-1 space-y-0.5">
                        <span className="font-semibold text-stone-700">
                          {item.customization.portion} Plate • {item.customization.spiceLevel}
                        </span>
                        {item.customization.addons.length > 0 && (
                          <div className="text-amber-800 font-medium">
                            + {item.customization.addons.map(a => `${a.name} (₹${a.price})`).join(', ')}
                          </div>
                        )}
                        {item.customization.specialInstructions && (
                          <div className="italic text-stone-600">
                            Note: "{item.customization.specialInstructions}"
                          </div>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.cartItemId)}
                      className="text-stone-400 hover:text-red-600 transition p-1"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Quantity and Line Total */}
                  <div className="flex items-center justify-between pt-2 border-t border-stone-200/80">
                    <span className="text-xs font-black text-stone-900">
                      ₹{item.totalPrice}
                    </span>

                    <div className="flex items-center border border-stone-300 bg-white rounded-lg overflow-hidden shadow-xs">
                      <button
                        onClick={() => updateCartQuantity(item.cartItemId, -1)}
                        className="px-2 py-1 text-stone-600 hover:bg-stone-100 transition"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 py-1 text-xs font-black text-stone-800 min-w-[24px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.cartItemId, 1)}
                        className="px-2 py-1 text-stone-600 hover:bg-stone-100 transition"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Kitchen Notes */}
            <div className="bg-stone-50 p-3 rounded-xl border border-stone-200 space-y-1.5">
              <label className="text-xs font-black uppercase tracking-wider text-stone-700 block">
                Special Instructions for Kitchen
              </label>
              <textarea
                value={kitchenNotes}
                onChange={(e) => setKitchenNotes(e.target.value)}
                placeholder="e.g. Serve beverages first, please bring extra tissues..."
                rows={2}
                maxLength={140}
                className="w-full p-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:ring-1 focus:ring-brand-red bg-white"
              />
            </div>

            {/* Optional Customer Name & Phone for Table Record */}
            <div className="bg-stone-50 p-3 rounded-xl border border-stone-200 space-y-2">
              <label className="text-xs font-black uppercase tracking-wider text-stone-700 block">
                Customer Details <span className="font-normal text-stone-400">(Optional)</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-stone-300 focus:outline-none focus:ring-1 focus:ring-brand-red bg-white"
                />
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Mobile (for SMS bill)"
                  className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-stone-300 focus:outline-none focus:ring-1 focus:ring-brand-red bg-white"
                />
              </div>
            </div>

            {/* Coupon Code Section */}
            <div className="bg-amber-50/70 p-3 rounded-xl border border-amber-200 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-black text-amber-900">
                <Tag className="w-3.5 h-3.5" />
                <span>Offers & Coupons</span>
              </div>

              {appliedCoupon ? (
                <div className="flex items-center justify-between bg-white px-3 py-2 rounded-lg border border-emerald-300 text-xs">
                  <div className="flex items-center gap-1.5 text-emerald-800 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>{appliedCoupon.code} applied (-₹{couponDiscount})</span>
                  </div>
                  <button
                    onClick={removeCouponCode}
                    className="text-stone-400 hover:text-red-600 font-bold text-xs"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter DEMO10 / FEAST50"
                    className="flex-1 px-2.5 py-1.5 text-xs uppercase font-bold rounded-lg border border-stone-300 bg-white focus:outline-none focus:ring-1 focus:ring-brand-red"
                  />
                  <button
                    type="submit"
                    className="bg-brand-red hover:bg-red-700 text-white text-xs font-black px-3 py-1.5 rounded-lg transition"
                  >
                    Apply
                  </button>
                </form>
              )}
            </div>

            {/* Bill Summary */}
            <div className="bg-stone-50 p-3 rounded-xl border border-stone-200 text-xs space-y-1.5">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span className="font-bold text-stone-800">₹{cartSubtotal}</span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Coupon Discount</span>
                  <span>-₹{couponDiscount}</span>
                </div>
              )}
              <div className="flex justify-between text-stone-600">
                <span>Restaurant GST (5%)</span>
                <span className="font-bold text-stone-800">₹{cartTax}</span>
              </div>
              <div className="flex justify-between text-sm font-black text-stone-900 pt-2 border-t border-stone-200">
                <span>Total Amount</span>
                <span className="text-brand-red">₹{cartGrandTotal}</span>
              </div>
            </div>

            {errorMsg && (
              <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>
        )}

        {/* Footer Place Order Button */}
        {cart.length > 0 && (
          <div className="p-4 bg-stone-50 border-t border-stone-200">
            <button
              onClick={handlePlaceOrder}
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-brand-red to-orange-600 hover:from-red-700 hover:to-orange-700 text-white py-3 px-4 rounded-xl font-black text-sm shadow-lg flex items-center justify-between transition active:scale-95 disabled:opacity-50"
            >
              <div className="flex items-center gap-2">
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? 'Sending to Kitchen...' : 'PLACE ORDER'}</span>
              </div>
              <span className="text-base">₹{cartGrandTotal}</span>
            </button>
            <p className="text-[10px] text-center text-stone-500 mt-2">
              Dine-in orders are immediately sent to the kitchen display screen.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
