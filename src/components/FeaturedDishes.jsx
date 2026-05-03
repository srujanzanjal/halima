import React from 'react';
import { useStore } from '../services/store';
import DishCard from './DishCard';
import { Star } from 'lucide-react';

const FeaturedDishes = () => {
  const { menu } = useStore();
  
  // Get 3-6 bestseller or chef special items that are available
  const featured = menu
    .filter(dish => dish.available && dish.tags?.some(tag => tag === "Bestseller" || tag === "Chef Special"))
    .slice(0, 4); // Take top 4 for a nice grid

  if (featured.length === 0) return null;

  return (
    <div className="mb-12">
      <div className="flex items-center gap-2 mb-6">
        <Star className="w-5 h-5 text-gold-500 fill-gold-500" />
        <h2 className="text-2xl font-serif text-ivory-100">Chef's Recommendations</h2>
      </div>
      
      {/* Horizontal scroll on mobile, grid on desktop */}
      <div className="flex overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-6 no-scrollbar snap-x">
        {featured.map(dish => (
          <div key={dish.id} className="w-[85vw] sm:w-auto shrink-0 snap-center">
            <DishCard dish={dish} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedDishes;
