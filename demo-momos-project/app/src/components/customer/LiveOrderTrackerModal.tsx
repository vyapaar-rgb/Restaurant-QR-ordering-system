import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  X,
  Clock,
  CheckCircle2,
  ChefHat,
  Utensils,
  ReceiptText,
  PlusCircle,
  BellRing,
  AlertCircle
} from 'lucide-react';
import { OrderStatus } from '../../types';

const STATUS_STEPS: { key: OrderStatus; label: string; icon: any }[] = [
  { key: 'NEW ORDER', label: 'Order Received', icon: Clock },
  { key: 'ACCEPTED', label: 'Accepted', icon: CheckCircle2 },
  { key: 'PREPARING', label: 'Cooking in Kitchen', icon: ChefHat },
  { key: 'READY', label: 'Ready to Serve', icon: BellRing },
  { key: 'SERVED', label: 'Served at Table', icon: Utensils }
];

function getStepIndex(status: OrderStatus): number {
  switch (status) {
    case 'NEW ORDER': return 0;
    case 'ACCEPTED': return 1;
    case 'PREPARING': return 2;
    case 'READY': return 3;
    case 'SERVED': return 4;
    default: return 0;
  }
}

export const LiveOrderTrackerModal: React.FC = () => {
  const {
    tableNumber,
    isTrackingOpen,
    setIsTrackingOpen,
    sessionOrders,
    sessionBill,
    setIsWaiterModalOpen
  } = useApp();

  if (!isTrackingOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-slide-up">
        {/* Header */}
        <div className="p-4 border-b border-stone-200 flex items-center justify-between bg-gradient-to-r from-brand-red to-orange-600 text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center font-bold text-sm">
              <Utensils className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-black text-sm sm:text-base leading-tight">
                Table {tableNumber} Dining Session
              </h3>
              <p className="text-[11px] text-white/80">
                Live Kitchen Status & Combined Running Bill
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsTrackingOpen(false)}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
          {sessionOrders.length === 0 ? (
            <div className="text-center py-8 text-stone-500">
              <Utensils className="w-12 h-12 text-stone-300 mx-auto mb-2" />
              <p className="text-sm font-bold text-stone-700">No active orders yet.</p>
              <p className="text-xs text-stone-400">Add dishes to your cart and tap Place Order.</p>
            </div>
          ) : (
            <>
              {/* Order Rounds List */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black uppercase tracking-wider text-stone-700">
                    Order Tickets ({sessionOrders.length} {sessionOrders.length === 1 ? 'Round' : 'Rounds'})
                  </h4>
                  <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    Auto-Refreshing
                  </span>
                </div>

                {sessionOrders.map((ord, idx) => {
                  const currentStepIdx = getStepIndex(ord.status);
                  const isCancelled = ord.status === 'CANCELLED';

                  return (
                    <div
                      key={ord.id}
                      className="bg-stone-50 border border-stone-200 rounded-2xl p-4 space-y-3 shadow-xs"
                    >
                      {/* Ticket Header */}
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xs font-black text-stone-900 block">
                            Round #{ord.roundNumber || (idx + 1)} • Ticket #{ord.id}
                          </span>
                          <span className="text-[10px] text-stone-400">
                            {new Date(ord.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>

                        <span className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full ${
                          ord.status === 'READY'
                            ? 'bg-emerald-100 text-emerald-800 animate-pulse'
                            : ord.status === 'PREPARING'
                            ? 'bg-amber-100 text-amber-800'
                            : ord.status === 'SERVED'
                            ? 'bg-stone-200 text-stone-700'
                            : isCancelled
                            ? 'bg-red-100 text-red-700'
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {ord.status}
                        </span>
                      </div>

                      {/* Timeline Stepper */}
                      {!isCancelled && (
                        <div className="pt-2 pb-1">
                          <div className="flex items-center justify-between relative">
                            {/* Connecting line */}
                            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-stone-200 z-0" />
                            <div
                              className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 bg-brand-red z-0 transition-all duration-500"
                              style={{ width: `${(currentStepIdx / (STATUS_STEPS.length - 1)) * 100}%` }}
                            />

                            {STATUS_STEPS.map((step, sIdx) => {
                              const isCompleted = sIdx <= currentStepIdx;
                              const isCurrent = sIdx === currentStepIdx;
                              const StepIcon = step.icon;

                              return (
                                <div key={step.key} className="relative z-10 flex flex-col items-center">
                                  <div
                                    className={`w-6 h-6 rounded-full flex items-center justify-center transition ${
                                      isCurrent
                                        ? 'bg-brand-red text-white ring-4 ring-brand-red/20 shadow'
                                        : isCompleted
                                        ? 'bg-brand-red text-white'
                                        : 'bg-white border-2 border-stone-300 text-stone-400'
                                    }`}
                                  >
                                    <StepIcon className="w-3 h-3" />
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                          <div className="flex justify-between text-[9px] font-bold text-stone-500 mt-2 px-1">
                            <span>Received</span>
                            <span>Cooking</span>
                            <span>Ready</span>
                            <span>Served</span>
                          </div>
                        </div>
                      )}

                      {/* Items in this round */}
                      <div className="bg-white p-2.5 rounded-xl border border-stone-200/80 space-y-1.5 text-xs">
                        {ord.items.map((it, iIdx) => (
                          <div key={iIdx} className="flex justify-between items-center text-stone-700">
                            <div>
                              <span className="font-bold text-stone-900">{it.quantity}x</span>{' '}
                              <span>{it.name}</span>{' '}
                              <span className="text-[10px] text-stone-400">({it.customization?.portion || 'Full'})</span>
                            </div>
                            <span className="font-bold text-stone-900">₹{it.totalPrice}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Combined Master Table Bill */}
              {sessionBill && (
                <div className="bg-amber-50/80 border border-amber-300 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <ReceiptText className="w-4 h-4 text-amber-800" />
                    <h4 className="text-xs font-black uppercase tracking-wider text-amber-950">
                      Combined Table Bill Summary
                    </h4>
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-stone-600">
                      <span>Total Dishes Ordered</span>
                      <span className="font-bold text-stone-800">
                        {sessionBill.items.reduce((s, it) => s + it.quantity, 0)} items
                      </span>
                    </div>
                    <div className="flex justify-between text-stone-600">
                      <span>Subtotal</span>
                      <span className="font-bold text-stone-800">₹{sessionBill.subtotal}</span>
                    </div>
                    {sessionBill.discount > 0 && (
                      <div className="flex justify-between text-emerald-700 font-bold">
                        <span>Discount Applied</span>
                        <span>-₹{sessionBill.discount}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-stone-600">
                      <span>GST (5%)</span>
                      <span className="font-bold text-stone-800">₹{sessionBill.tax}</span>
                    </div>
                    <div className="flex justify-between text-sm font-black text-stone-900 pt-2 border-t border-amber-200">
                      <span>Grand Total</span>
                      <span className="text-brand-red">₹{sessionBill.grandTotal}</span>
                    </div>
                  </div>

                  <p className="text-[10px] text-amber-800">
                    💡 Payment is collected at the end of your dining session. You can pay via Cash or UPI at your table!
                  </p>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-stone-50 border-t border-stone-200 flex items-center gap-2">
          {/* Order More Items Button */}
          <button
            onClick={() => setIsTrackingOpen(false)}
            className="flex-1 bg-brand-red hover:bg-red-700 text-white py-2.5 px-4 rounded-xl font-black text-xs shadow transition active:scale-95 flex items-center justify-center gap-1.5"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Order More Dishes / Drinks</span>
          </button>

          {/* Request Bill Button */}
          <button
            onClick={() => {
              setIsTrackingOpen(false);
              setIsWaiterModalOpen(true);
            }}
            className="bg-stone-200 hover:bg-stone-300 text-stone-800 py-2.5 px-3 rounded-xl font-bold text-xs transition active:scale-95 flex items-center gap-1"
          >
            <BellRing className="w-3.5 h-3.5 text-brand-orange" />
            <span>Request Bill</span>
          </button>
        </div>
      </div>
    </div>
  );
};
