import React, { useState, useEffect } from 'react';
import { useStore } from '../services/store';
import { ChefHat, Check, Clock, X, BellRing } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

const KitchenPage = () => {
  const { orders, updateOrderStatus } = useStore();
  const [activeFilter, setActiveFilter] = useState('All');
  const [lastOrderCount, setLastOrderCount] = useState(orders.length);
  const [showNotification, setShowNotification] = useState(false);

  // Poll or check for new orders to show notification
  useEffect(() => {
    if (orders.length > lastOrderCount) {
      // New order arrived!
      setShowNotification(true);
      
      // Play a notification sound if allowed by browser (optional, keeping it visual for now)
      // const audio = new Audio('/notification.mp3'); audio.play().catch(e=>e);

      const timer = setTimeout(() => setShowNotification(false), 5000);
      setLastOrderCount(orders.length);
      return () => clearTimeout(timer);
    }
  }, [orders.length, lastOrderCount]);

  const filteredOrders = orders.filter(order => {
    if (activeFilter === 'All') return true;
    return order.status === activeFilter;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'New': return 'border-gold-500 bg-gold-500/10 text-gold-400';
      case 'Preparing': return 'border-blue-500 bg-blue-500/10 text-blue-400';
      case 'Ready': return 'border-green-500 bg-green-500/10 text-green-400';
      case 'Completed': return 'border-black-600 bg-black-800 text-ivory-200/50';
      case 'Cancelled': return 'border-red-500 bg-red-500/10 text-red-400';
      default: return 'border-black-600';
    }
  };

  const timeAgo = (isoString) => {
    const minutes = Math.floor((new Date() - new Date(isoString)) / 60000);
    if (minutes < 1) return 'Just now';
    return `${minutes} min ago`;
  };

  return (
    <div className="min-h-screen bg-black-900 pb-12">
      {/* Header */}
      <header className="bg-black-800 border-b border-black-600 sticky top-0 z-30">
        <div className="px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <ChefHat className="w-8 h-8 text-ivory-100" />
            <div>
              <h1 className="text-xl font-serif text-ivory-100">Kitchen Display System</h1>
              <p className="text-xs text-gold-400">Halima Hotel</p>
            </div>
          </div>
          
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {['All', 'New', 'Preparing', 'Ready', 'Completed'].map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={clsx(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-colors border",
                  activeFilter === filter
                    ? "bg-ivory-100 text-black-900 border-ivory-100"
                    : "bg-black-900 text-ivory-200 border-black-600 hover:border-ivory-200/30"
                )}
              >
                {filter}
                {filter !== 'All' && (
                  <span className="ml-2 bg-black-900/50 px-2 py-0.5 rounded-full text-xs">
                    {orders.filter(o => o.status === filter).length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* New Order Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-gold-500 text-black-900 px-6 py-3 rounded-full font-bold shadow-[0_0_20px_rgba(212,175,55,0.4)] flex items-center gap-3"
          >
            <BellRing className="w-5 h-5 animate-bounce" />
            New Order Received!
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredOrders.map(order => (
              <motion.div
                key={order.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className={clsx(
                  "bg-black-800 rounded-xl overflow-hidden border-2 flex flex-col transition-colors",
                  getStatusColor(order.status),
                  order.status === 'New' && "shadow-[0_0_15px_rgba(212,175,55,0.15)]"
                )}
              >
                {/* KOT Header */}
                <div className="px-5 py-3 border-b border-black-600/50 flex justify-between items-center bg-black-900/30">
                  <div>
                    <span className="text-xl font-bold text-ivory-100 mr-3">Table {order.table}</span>
                    <span className="text-sm font-mono text-ivory-200/50">{order.id}</span>
                  </div>
                  <div className="text-right">
                    <span className={clsx("text-sm font-bold block", getStatusColor(order.status).split(' ')[2])}>
                      {order.status.toUpperCase()}
                    </span>
                    <span className="text-xs text-ivory-200/50">{timeAgo(order.timestamp)}</span>
                  </div>
                </div>

                {/* Items */}
                <div className="p-5 flex-1">
                  <ul className="space-y-3">
                    {order.items.map((item, idx) => (
                      <li key={idx} className="flex justify-between items-start border-b border-black-600/30 pb-3 last:border-0 last:pb-0">
                        <div className="flex items-start gap-3">
                          <span className="bg-black-900 border border-black-600 text-ivory-100 font-bold w-7 h-7 rounded flex items-center justify-center flex-shrink-0">
                            {item.quantity}
                          </span>
                          <div>
                            <p className="text-ivory-100 font-medium text-lg leading-tight">{item.name}</p>
                            {/* In a real app we might have per-item modifiers here */}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Special Instructions */}
                  {order.instructions && (
                    <div className="mt-4 p-3 bg-red-900/20 border border-red-500/20 rounded-lg">
                      <p className="text-xs text-red-400 uppercase font-bold mb-1">Special Instructions</p>
                      <p className="text-ivory-100 text-sm">{order.instructions}</p>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="p-4 bg-black-900/50 border-t border-black-600/50 grid grid-cols-2 gap-3">
                  {order.status === 'New' && (
                    <>
                      <button 
                        onClick={() => updateOrderStatus(order.id, 'Cancelled')}
                        className="py-3 rounded-lg border border-red-500/50 text-red-400 font-medium hover:bg-red-500/10 transition-colors flex items-center justify-center gap-2"
                      >
                        <X className="w-4 h-4" /> Cancel
                      </button>
                      <button 
                        onClick={() => updateOrderStatus(order.id, 'Preparing')}
                        className="py-3 rounded-lg bg-gold-500 text-black-900 font-bold hover:bg-gold-400 transition-colors shadow-lg flex items-center justify-center gap-2"
                      >
                        <ChefHat className="w-4 h-4" /> Accept & Prep
                      </button>
                    </>
                  )}
                  
                  {order.status === 'Preparing' && (
                    <>
                      <button className="py-3 rounded-lg border border-black-600 text-ivory-200/50 font-medium cursor-not-allowed">
                        Preparing...
                      </button>
                      <button 
                        onClick={() => updateOrderStatus(order.id, 'Ready')}
                        className="py-3 rounded-lg bg-blue-500 text-white font-bold hover:bg-blue-400 transition-colors shadow-lg flex items-center justify-center gap-2"
                      >
                        <Check className="w-4 h-4" /> Mark Ready
                      </button>
                    </>
                  )}

                  {order.status === 'Ready' && (
                    <>
                      <button className="py-3 rounded-lg border border-black-600 text-ivory-200/50 font-medium cursor-not-allowed">
                        Awaiting Pickup
                      </button>
                      <button 
                        onClick={() => updateOrderStatus(order.id, 'Completed')}
                        className="py-3 rounded-lg bg-green-500 text-white font-bold hover:bg-green-400 transition-colors shadow-lg flex items-center justify-center gap-2"
                      >
                        <Check className="w-4 h-4" /> Complete
                      </button>
                    </>
                  )}
                  
                  {(order.status === 'Completed' || order.status === 'Cancelled') && (
                    <div className="col-span-2 text-center py-2 text-ivory-200/30 text-sm">
                      Order Closed
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredOrders.length === 0 && (
            <div className="col-span-full py-20 flex flex-col items-center justify-center text-ivory-200/30">
              <Clock className="w-16 h-16 mb-4 opacity-50" />
              <p className="text-xl">No orders in this status</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default KitchenPage;
