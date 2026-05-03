import React, { useState } from 'react';
import { useStore } from '../services/store';
import { ShoppingBag, X, Plus, Minus, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Cart = ({ tableNumber, isOpen, onClose, onCheckout }) => {
  const { cart, updateCartQuantity, removeFromCart, cartTotal } = useStore();
  const [instructions, setInstructions] = useState('');

  if (!isOpen && cart.length === 0) return null;

  const total = cartTotal();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop for mobile */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black-900/80 backdrop-blur-sm z-40 lg:hidden"
          />

          {/* Cart Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-black-800 border-l border-gold-500/20 shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-black-600 flex justify-between items-center bg-black-900/50">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-gold-500 w-6 h-6" />
                <h2 className="text-xl font-serif text-ivory-100">Your Order</h2>
              </div>
              <button 
                onClick={onClose}
                className="text-ivory-200 hover:text-gold-400 transition-colors p-2 rounded-full hover:bg-black-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Table Info */}
            <div className="bg-gold-500/10 border-b border-gold-500/20 px-6 py-3 flex justify-between items-center">
              <span className="text-ivory-200 text-sm">Dining at</span>
              <span className="text-gold-400 font-medium">Table {tableNumber || '?'}</span>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-ivory-200/50 space-y-4">
                  <ShoppingBag className="w-16 h-16 opacity-20" />
                  <p>Your cart is empty</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-4 items-start">
                    <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-black-600">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="text-ivory-100 font-medium text-sm leading-tight">{item.name}</h4>
                        <span className="text-gold-400 font-medium text-sm ml-2">₹{item.price * item.quantity}</span>
                      </div>
                      
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center bg-black-900 rounded-full border border-black-600">
                          <button 
                            onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                            className="w-7 h-7 flex items-center justify-center text-ivory-200 hover:text-gold-400 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium text-ivory-100">{item.quantity}</span>
                          <button 
                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 flex items-center justify-center text-ivory-200 hover:text-gold-400 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-xs text-red-400/70 hover:text-red-400 transition-colors underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}

              {/* Special Instructions */}
              {cart.length > 0 && (
                <div className="pt-4 border-t border-black-600">
                  <label className="block text-xs text-ivory-200 mb-2 uppercase tracking-wider">
                    Special Instructions
                  </label>
                  <textarea
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    placeholder="E.g. Make it less spicy, no onions..."
                    className="w-full bg-black-900 border border-black-600 rounded-lg p-3 text-sm text-ivory-100 placeholder-ivory-200/30 focus:outline-none focus:border-gold-500/50 resize-none h-20 transition-colors"
                  />
                </div>
              )}
            </div>

            {/* Footer / Checkout */}
            {cart.length > 0 && (
              <div className="p-6 bg-black-900 border-t border-black-600">
                <div className="flex justify-between items-center mb-4 text-ivory-100">
                  <span className="text-ivory-200">Subtotal</span>
                  <span className="font-medium">₹{total}</span>
                </div>
                <div className="flex justify-between items-center mb-6 text-ivory-100">
                  <span className="text-ivory-200">Taxes & Charges</span>
                  <span className="font-medium">Calculated at counter</span>
                </div>
                <button
                  onClick={() => {
                    onCheckout(instructions);
                    setInstructions('');
                  }}
                  className="w-full bg-gold-500 hover:bg-gold-400 text-black-900 font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-[0_0_15px_rgba(212,175,55,0.2)]"
                >
                  <span>Place Order (₹{total})</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Cart;
