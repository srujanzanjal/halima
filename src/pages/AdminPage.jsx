import React, { useState } from 'react';
import { useStore } from '../services/store';
import { Settings, TrendingUp, Package, ShoppingBag, Edit, Check, X } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminPage = () => {
  const { menu, orders, toggleDishAvailability } = useStore();
  
  // Stats
  const todayOrders = orders.filter(o => {
    // For demo, just counting all orders as "today"
    return true; 
  });
  
  const totalRevenue = todayOrders.reduce((sum, order) => sum + order.total, 0);
  const activeDishesCount = menu.filter(m => m.available).length;

  const stats = [
    { label: "Today's Revenue", value: `₹${totalRevenue.toLocaleString()}`, icon: TrendingUp, color: "text-gold-500" },
    { label: "Today's Orders", value: todayOrders.length, icon: ShoppingBag, color: "text-blue-400" },
    { label: "Active Dishes", value: activeDishesCount, icon: Package, color: "text-green-400" },
    { label: "Total Menu Items", value: menu.length, icon: Settings, color: "text-ivory-200" }
  ];

  return (
    <div className="min-h-screen bg-black-900 pb-20">
      {/* Header */}
      <header className="bg-black-800 border-b border-black-600 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Settings className="w-6 h-6 text-gold-500" />
            <div>
              <h1 className="text-xl font-serif text-ivory-100">Restaurant Admin</h1>
              <p className="text-xs text-gold-400">Manager Dashboard</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-black-800 border border-black-600 rounded-xl p-6 flex items-center gap-4"
              >
                <div className={`p-4 bg-black-900 rounded-lg ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-ivory-200/70 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-ivory-100">{stat.value}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Menu Management */}
        <div className="bg-black-800 border border-black-600 rounded-xl overflow-hidden">
          <div className="px-6 py-5 border-b border-black-600 bg-black-900/50 flex justify-between items-center">
            <h2 className="text-lg font-serif text-ivory-100">Menu Management</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-black-900 border-b border-black-600">
                  <th className="px-6 py-4 text-xs font-medium text-ivory-200 uppercase tracking-wider">Item</th>
                  <th className="px-6 py-4 text-xs font-medium text-ivory-200 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-4 text-xs font-medium text-ivory-200 uppercase tracking-wider">Price</th>
                  <th className="px-6 py-4 text-xs font-medium text-ivory-200 uppercase tracking-wider text-center">Status</th>
                  <th className="px-6 py-4 text-xs font-medium text-ivory-200 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black-600">
                {menu.map((dish) => (
                  <tr key={dish.id} className="hover:bg-black-900/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-md overflow-hidden flex-shrink-0">
                          <img src={dish.image} alt={dish.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <div className="font-medium text-ivory-100 flex items-center gap-2">
                            {dish.name}
                            <div className={`w-2 h-2 rounded-full ${dish.isVeg ? 'bg-green-500' : 'bg-red-500'}`}></div>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-ivory-200">
                      {dish.category}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gold-400">
                      ₹{dish.price}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${
                        dish.available 
                          ? 'bg-green-500/10 text-green-400 border-green-500/20' 
                          : 'bg-red-500/10 text-red-400 border-red-500/20'
                      }`}>
                        {dish.available ? 'Available' : 'Unavailable'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => toggleDishAvailability(dish.id)}
                          className={`p-2 rounded-lg border transition-colors ${
                            dish.available 
                              ? 'border-red-500/30 text-red-400 hover:bg-red-500/10' 
                              : 'border-green-500/30 text-green-400 hover:bg-green-500/10'
                          }`}
                          title={dish.available ? "Mark Unavailable" : "Mark Available"}
                        >
                          {dish.available ? <X className="w-4 h-4" /> : <Check className="w-4 h-4" />}
                        </button>
                        {/* Edit button visually there but functional implementation requires a modal not requested in prompt for active mutation */}
                        <button className="p-2 rounded-lg border border-black-600 text-ivory-200 hover:text-gold-400 hover:border-gold-500/30 transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminPage;
