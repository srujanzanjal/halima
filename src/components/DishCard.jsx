import React from 'react';
import { useStore } from '../services/store';
import { Plus, Minus, Flame, Crown, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const DishCard = ({ dish }) => {
  const { cart, addToCart, updateCartQuantity, removeFromCart } = useStore();
  const cartItem = cart.find(item => item.id === dish.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  const handleAdd = () => {
    addToCart(dish);
  };

  const handleIncrease = () => {
    updateCartQuantity(dish.id, quantity + 1);
  };

  const handleDecrease = () => {
    if (quantity === 1) {
      removeFromCart(dish.id);
    } else {
      updateCartQuantity(dish.id, quantity - 1);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="premium-card flex flex-col h-full bg-black-800"
    >
      <div className="relative h-48 sm:h-56 overflow-hidden">
        <img 
          src={dish.image} 
          alt={dish.name} 
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-110 opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black-900 via-transparent to-transparent" />
        
        {/* Veg/Non-Veg indicator */}
        <div className="absolute top-4 right-4 bg-black-900/80 backdrop-blur p-1.5 rounded border border-black-600">
          <div className={`w-3 h-3 rounded-full ${dish.isVeg ? 'bg-green-500' : 'bg-red-500'}`}></div>
        </div>

        {/* Tags */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {dish.tags?.includes("Bestseller") && (
            <span className="bg-gold-500 text-black-900 text-xs font-bold px-2.5 py-1 rounded-sm flex items-center gap-1 shadow-lg">
              <Star className="w-3 h-3" /> Bestseller
            </span>
          )}
          {dish.tags?.includes("Chef Special") && (
            <span className="bg-black-900/80 text-gold-400 border border-gold-500/30 text-xs font-bold px-2.5 py-1 rounded-sm flex items-center gap-1 backdrop-blur-sm">
              <Crown className="w-3 h-3" /> Chef Special
            </span>
          )}
        </div>
      </div>

      <div className="p-5 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-serif text-ivory-100 pr-2">{dish.name}</h3>
          <span className="text-lg font-bold text-gold-500 whitespace-nowrap">₹{dish.price}</span>
        </div>
        
        <p className="text-ivory-200/70 text-sm mb-4 line-clamp-2 flex-grow">
          {dish.description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-black-600/50">
          <div className="flex items-center gap-2">
            {dish.tags?.includes("Spicy") && (
              <span className="text-red-400 flex items-center text-xs gap-1">
                <Flame className="w-3 h-3" /> Spicy
              </span>
            )}
          </div>
          
          {quantity === 0 ? (
            <button 
              onClick={handleAdd}
              className="bg-gold-500 hover:bg-gold-400 text-black-900 font-medium px-6 py-2 rounded-full transition-colors flex items-center gap-2 text-sm shadow-[0_0_10px_rgba(212,175,55,0.2)]"
            >
              <Plus className="w-4 h-4" /> Add
            </button>
          ) : (
            <div className="flex items-center bg-black-900 rounded-full border border-gold-500/30 p-1">
              <button 
                onClick={handleDecrease}
                className="w-8 h-8 flex items-center justify-center text-gold-400 hover:bg-black-800 rounded-full transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-medium text-ivory-100">{quantity}</span>
              <button 
                onClick={handleIncrease}
                className="w-8 h-8 flex items-center justify-center text-gold-400 hover:bg-black-800 rounded-full transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default DishCard;
