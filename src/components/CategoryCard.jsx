import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useStore } from '../services/store';

const CategoryCard = ({ category, onClick }) => {
  const { menu } = useStore();
  
  const itemCount = menu.filter(dish => dish.category === category.name && dish.available).length;

  return (
    <motion.div 
      whileHover={{ y: -5, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="premium-card relative h-40 sm:h-48 cursor-pointer overflow-hidden group"
    >
      <div className="absolute inset-0">
        <img 
          src={category.image} 
          alt={category.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black-900 via-black-900/60 to-transparent" />
      </div>

      <div className="absolute inset-0 p-5 flex flex-col justify-end">
        <div className="flex justify-between items-end">
          <div className="pr-4">
            <h3 className="text-xl font-serif text-ivory-100 mb-1">{category.name}</h3>
            <p className="text-xs text-gold-400 opacity-90">{category.subtitle}</p>
          </div>
          <div className="flex flex-col items-end gap-2 shrink-0">
            <span className="text-xs font-medium bg-black-900/80 text-ivory-200 px-2 py-1 rounded border border-black-600 backdrop-blur-sm">
              {itemCount} items
            </span>
            <div className="w-8 h-8 rounded-full bg-gold-500/20 flex items-center justify-center text-gold-400 group-hover:bg-gold-500 group-hover:text-black-900 transition-colors">
              <ChevronRight className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CategoryCard;
