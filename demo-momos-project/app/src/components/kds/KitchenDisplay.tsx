import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Order, OrderStatus, WaiterCall } from '../../types';
import { api } from '../../services/api';
import { soundManager } from '../../utils/sound';
import {
  ChefHat,
  Volume2,
  VolumeX,
  Clock,
  Utensils,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Bell,
  Check,
  Flame,
  Search,
  RefreshCw,
  XCircle
} from 'lucide-react';

export const KitchenDisplay: React.FC = () => {
  const [tickets, setTickets] = useState<Order[]>([]);
  const [waiterCalls, setWaiterCalls] = useState<WaiterCall[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>('active');
  const [filterTable, setFilterTable] = useState<string>('all');
  const [isMuted, setIsMuted] = useState<boolean>(soundManager.isMuted);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [cancellingOrderId, setCancellingOrderId] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState<string>('');

  const previousTicketsRef = useRef<Order[]>([]);

  // Fetch KDS orders & waiter calls
  const fetchKdsData = useCallback(async () => {
    try {
      const [kdsRes, calls] = await Promise.all([
        api.getKdsOrders(),
        api.getWaiterCalls(true)
      ]);

      const currentTickets = kdsRes.tickets || [];

      // Check if new incoming orders arrived compared to previous poll
      if (previousTicketsRef.current.length > 0) {
        const prevIds = new Set(previousTicketsRef.current.map(t => t.id));
        const hasNewOrder = currentTickets.some(t => !prevIds.has(t.id));
        if (hasNewOrder) {
          soundManager.playNewOrderChime();
        }
      }

      previousTicketsRef.current = currentTickets;
      setTickets(currentTickets);
      setWaiterCalls(calls || []);
      setLastUpdated(new Date());
    } catch (err) {
      console.error('KDS poll error:', err);
    }
  }, []);

  // Poll every 3 seconds for real-time kitchen updates
  useEffect(() => {
    fetchKdsData();
    const interval = setInterval(fetchKdsData, 3000);
    return () => clearInterval(interval);
  }, [fetchKdsData]);

  // Status transitions
  const handleAdvanceStatus = async (ticket: Order) => {
    let nextStatus: OrderStatus;
    if (ticket.status === 'NEW ORDER') nextStatus = 'ACCEPTED';
    else if (ticket.status === 'ACCEPTED') nextStatus = 'PREPARING';
    else if (ticket.status === 'PREPARING') {
      nextStatus = 'READY';
      soundManager.playOrderReady();
    } else if (ticket.status === 'READY') nextStatus = 'SERVED';
    else return;

    try {
      await api.updateOrderStatus(ticket.id, nextStatus);
      await fetchKdsData();
    } catch (err: any) {
      alert(`Error updating ticket status: ${err.message}`);
    }
  };

  const handleCancelOrder = async (orderId: string) => {
    if (!cancelReason.trim()) {
      alert('Please specify a cancellation reason');
      return;
    }
    try {
      await api.cancelOrder(orderId, cancelReason.trim());
      setCancellingOrderId(null);
      setCancelReason('');
      await fetchKdsData();
    } catch (err: any) {
      alert(`Error cancelling ticket: ${err.message}`);
    }
  };

  const handleResolveCall = async (callId: string) => {
    try {
      await api.resolveWaiterCall(callId);
      setWaiterCalls(prev => prev.filter(c => c.id !== callId));
    } catch (e) {
      // quiet
    }
  };

  const toggleSound = () => {
    const muted = soundManager.toggleMute();
    setIsMuted(muted);
    if (!muted) {
      soundManager.playNewOrderChime();
    }
  };

  // Filter tickets
  const filteredTickets = tickets.filter(t => {
    if (filterStatus === 'active') {
      if (t.status === 'SERVED' || t.status === 'CANCELLED') return false;
    } else if (filterStatus !== 'all') {
      if (t.status !== filterStatus) return false;
    }

    if (filterTable !== 'all') {
      if (t.tableNumber.padStart(2, '0') !== filterTable.padStart(2, '0')) return false;
    }

    return true;
  });

  const newOrdersCount = tickets.filter(t => t.status === 'NEW ORDER').length;
  const preparingCount = tickets.filter(t => t.status === 'PREPARING' || t.status === 'ACCEPTED').length;
  const readyCount = tickets.filter(t => t.status === 'READY').length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans select-none">
      {/* Top KDS Header */}
      <header className="bg-slate-900 border-b border-slate-800 px-4 py-3 sticky top-0 z-30 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Logo & Kitchen Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-red to-orange-500 flex items-center justify-center text-white shadow-md">
              <ChefHat className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-black text-lg text-white tracking-tight">
                  DEMO MOMOS <span className="text-orange-400 font-extrabold">• KITCHEN DISPLAY SYSTEM (KDS)</span>
                </h1>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" title="Live Sync Active" />
              </div>
              <p className="text-xs text-slate-400">
                Tablet & Display Terminal • Updated {lastUpdated.toLocaleTimeString()}
              </p>
            </div>
          </div>

          {/* Quick Metrics & Controls */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Status counts badges */}
            <div className="flex items-center gap-1.5 bg-slate-800/80 px-2 py-1 rounded-lg border border-slate-700 text-xs font-bold">
              <span className={`px-2 py-0.5 rounded ${newOrdersCount > 0 ? 'bg-red-500 text-white animate-pulse' : 'text-slate-400'}`}>
                {newOrdersCount} New
              </span>
              <span className="text-slate-600">|</span>
              <span className="text-amber-400 px-1">{preparingCount} Cooking</span>
              <span className="text-slate-600">|</span>
              <span className="text-emerald-400 px-1">{readyCount} Ready</span>
            </div>

            {/* Sound Mute/Unmute */}
            <button
              onClick={toggleSound}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                isMuted
                  ? 'bg-red-950 text-red-300 border-red-800'
                  : 'bg-emerald-950 text-emerald-300 border-emerald-800'
              }`}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{isMuted ? 'Muted' : 'Sound ON'}</span>
            </button>

            {/* Manual Refresh */}
            <button
              onClick={async () => {
                setIsRefreshing(true);
                await fetchKdsData();
                setIsRefreshing(false);
              }}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
              title="Refresh tickets"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Filter Navigation Bar */}
        <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
          {/* Status Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {[
              { id: 'active', label: 'All Active' },
              { id: 'NEW ORDER', label: `New (${newOrdersCount})` },
              { id: 'PREPARING', label: `Cooking (${preparingCount})` },
              { id: 'READY', label: `Ready (${readyCount})` },
              { id: 'all', label: 'All Tickets' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setFilterStatus(tab.id)}
                className={`px-3 py-1 rounded-lg text-xs font-black transition ${
                  filterStatus === tab.id
                    ? 'bg-orange-500 text-white shadow'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Table filter */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400 font-semibold">Table:</span>
            <select
              value={filterTable}
              onChange={(e) => setFilterTable(e.target.value)}
              className="bg-slate-800 border border-slate-700 text-slate-200 rounded px-2.5 py-1 text-xs font-bold focus:outline-none focus:ring-1 focus:ring-orange-500"
            >
              <option value="all">All Tables (01-10)</option>
              {Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(2, '0')).map(num => (
                <option key={num} value={num}>
                  Table {num}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      {/* Waiter Calls Alerts Banner */}
      {waiterCalls.length > 0 && (
        <div className="bg-amber-500/20 border-b border-amber-500/40 px-4 py-2.5">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2 text-amber-300 text-xs sm:text-sm font-bold">
              <Bell className="w-4 h-4 text-amber-400 animate-bounce" />
              <span>Service Calls:</span>
              <div className="flex items-center gap-2 flex-wrap">
                {waiterCalls.map(c => (
                  <span
                    key={c.id}
                    className="inline-flex items-center gap-1.5 bg-amber-400/20 text-amber-200 border border-amber-400/30 px-2.5 py-0.5 rounded-full text-xs font-semibold"
                  >
                    <span>Table {c.tableNumber}: {c.message}</span>
                    <button
                      onClick={() => handleResolveCall(c.id)}
                      className="ml-1 hover:text-white bg-amber-500/40 rounded-full p-0.5"
                      title="Mark Handled"
                    >
                      <Check className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Ticket Cards Grid */}
      <main className="flex-1 p-4 overflow-y-auto">
        {filteredTickets.length === 0 ? (
          <div className="h-96 flex flex-col items-center justify-center text-center p-6 text-slate-500">
            <ChefHat className="w-16 h-16 text-slate-700 mb-3" />
            <h3 className="text-lg font-black text-slate-300 mb-1">
              Kitchen All Clear!
            </h3>
            <p className="text-xs text-slate-500 max-w-sm">
              No orders pending under current filters. New orders placed from tables will chime and appear here instantly.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredTickets.map(ticket => {
              const elapsed = ticket.elapsedMinutes ?? 0;
              const isNew = ticket.status === 'NEW ORDER';
              const isPreparing = ticket.status === 'PREPARING';
              const isAccepted = ticket.status === 'ACCEPTED';
              const isReady = ticket.status === 'READY';
              const isDelayed = elapsed >= 10;

              return (
                <div
                  key={ticket.id}
                  className={`rounded-2xl border flex flex-col justify-between transition-all duration-200 overflow-hidden shadow-xl ${
                    isNew
                      ? 'border-red-500 bg-slate-900 ring-2 ring-red-500/40 animate-pulse-glow'
                      : isDelayed
                      ? 'border-amber-500 bg-slate-900 ring-1 ring-amber-500/50'
                      : 'border-slate-800 bg-slate-900'
                  }`}
                >
                  {/* Ticket Header */}
                  <div className={`p-3.5 border-b flex items-start justify-between ${
                    isNew
                      ? 'bg-red-950/60 border-red-800'
                      : isReady
                      ? 'bg-emerald-950/60 border-emerald-800'
                      : isPreparing
                      ? 'bg-amber-950/60 border-amber-800'
                      : 'bg-slate-800/60 border-slate-800'
                  }`}>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-black text-white tracking-tight">
                          TABLE {ticket.tableNumber}
                        </span>
                        <span className="text-[11px] font-bold text-slate-400 bg-black/40 px-2 py-0.5 rounded">
                          R{ticket.roundNumber || 1}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-slate-400">
                        #{ticket.id} • {ticket.customerName || 'Dine-In'}
                      </span>
                    </div>

                    {/* Elapsed Timer Badge */}
                    <div className="text-right">
                      <div className={`inline-flex items-center gap-1 font-black text-xs px-2 py-0.5 rounded-full ${
                        isDelayed
                          ? 'bg-red-500 text-white animate-pulse'
                          : elapsed > 5
                          ? 'bg-amber-500 text-slate-950 font-black'
                          : 'bg-slate-800 text-slate-300'
                      }`}>
                        <Clock className="w-3 h-3" />
                        <span>{elapsed}m ago</span>
                      </div>
                      {isDelayed && (
                        <span className="text-[9px] font-black text-red-400 block uppercase tracking-wider mt-0.5">
                          ⚠️ Rush Order
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Items List */}
                  <div className="p-3.5 flex-1 space-y-3 overflow-y-auto max-h-72">
                    {ticket.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="bg-slate-950/70 p-2.5 rounded-xl border border-slate-800/80 space-y-1.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-baseline gap-2">
                            <span className="w-6 h-6 rounded-lg bg-orange-500 text-white font-black text-xs flex items-center justify-center flex-shrink-0">
                              {item.quantity}x
                            </span>
                            <span className="font-extrabold text-sm text-white leading-tight">
                              {item.name}
                            </span>
                          </div>
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${
                            item.customization?.portion === 'Half' ? 'bg-amber-900 text-amber-200' : 'bg-slate-800 text-slate-300'
                          }`}>
                            {item.customization?.portion || 'Full'}
                          </span>
                        </div>

                        {/* Spice & Addons badges */}
                        <div className="flex items-center gap-1.5 flex-wrap pl-8 text-[11px]">
                          {item.customization?.spiceLevel && (
                            <span className="bg-red-950 text-red-300 border border-red-900/60 font-bold px-1.5 py-0.2 rounded">
                              {item.customization.spiceLevel}
                            </span>
                          )}
                          {item.customization?.addons?.map(a => (
                            <span
                              key={a.id}
                              className="bg-slate-800 text-slate-300 px-1.5 py-0.2 rounded font-medium"
                            >
                              +{a.name}
                            </span>
                          ))}
                        </div>

                        {/* Special Instructions callout */}
                        {item.customization?.specialInstructions && (
                          <div className="ml-8 text-[11px] font-bold text-amber-300 bg-amber-950/60 border border-amber-900/60 px-2 py-1 rounded-md">
                            ⚠️ Note: "{item.customization.specialInstructions}"
                          </div>
                        )}
                      </div>
                    ))}

                    {/* Overall Order Notes */}
                    {ticket.notes && (
                      <div className="text-xs font-bold text-amber-300 bg-amber-950/80 border border-amber-800 p-2 rounded-xl">
                        📢 Kitchen Instructions: "{ticket.notes}"
                      </div>
                    )}
                  </div>

                  {/* Action Button Section */}
                  <div className="p-3 bg-slate-950 border-t border-slate-800 space-y-2">
                    {/* Status Advance Button */}
                    {isNew && (
                      <button
                        onClick={() => handleAdvanceStatus(ticket)}
                        className="w-full py-3 px-4 rounded-xl font-black text-sm bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white shadow-lg transition active:scale-98 flex items-center justify-center gap-2"
                      >
                        <Check className="w-5 h-5" />
                        <span>ACCEPT TICKET</span>
                      </button>
                    )}

                    {isAccepted && (
                      <button
                        onClick={() => handleAdvanceStatus(ticket)}
                        className="w-full py-3 px-4 rounded-xl font-black text-sm bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg transition active:scale-98 flex items-center justify-center gap-2"
                      >
                        <Flame className="w-5 h-5" />
                        <span>START COOKING</span>
                      </button>
                    )}

                    {isPreparing && (
                      <button
                        onClick={() => handleAdvanceStatus(ticket)}
                        className="w-full py-3 px-4 rounded-xl font-black text-sm bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg transition active:scale-98 flex items-center justify-center gap-2"
                      >
                        <CheckCircle2 className="w-5 h-5" />
                        <span>MARK READY FOR SERVING</span>
                      </button>
                    )}

                    {isReady && (
                      <button
                        onClick={() => handleAdvanceStatus(ticket)}
                        className="w-full py-3 px-4 rounded-xl font-black text-sm bg-blue-600 hover:bg-blue-500 text-white shadow-lg transition active:scale-98 flex items-center justify-center gap-2"
                      >
                        <Utensils className="w-5 h-5" />
                        <span>MARK SERVED AT TABLE</span>
                      </button>
                    )}

                    {/* Cancel button toggle */}
                    <div className="flex justify-between items-center text-[11px] pt-1">
                      <span className="text-slate-500">
                        Status: <strong className="text-slate-300">{ticket.status}</strong>
                      </span>
                      <button
                        onClick={() => setCancellingOrderId(cancellingOrderId === ticket.id ? null : ticket.id)}
                        className="text-red-400 hover:text-red-300 underline font-semibold"
                      >
                        Cancel
                      </button>
                    </div>

                    {/* Cancel Reason Prompt */}
                    {cancellingOrderId === ticket.id && (
                      <div className="p-2.5 rounded-xl bg-red-950/80 border border-red-800 space-y-2 mt-2">
                        <input
                          type="text"
                          value={cancelReason}
                          onChange={(e) => setCancelReason(e.target.value)}
                          placeholder="Reason: out of ingredients, duplicate..."
                          className="w-full px-2 py-1 text-xs bg-slate-900 border border-slate-700 rounded text-white focus:outline-none"
                        />
                        <div className="flex justify-end gap-1.5">
                          <button
                            onClick={() => setCancellingOrderId(null)}
                            className="px-2 py-0.5 text-xs text-slate-400 hover:text-white"
                          >
                            Back
                          </button>
                          <button
                            onClick={() => handleCancelOrder(ticket.id)}
                            className="px-2.5 py-0.5 text-xs font-bold bg-red-600 text-white rounded"
                          >
                            Confirm Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};
