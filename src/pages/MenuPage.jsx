import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useStore } from '../services/store';
import { categories } from '../data/mockMenu';
import DishCard from '../components/DishCard';
import Cart from '../components/Cart';
import CategoryCard from '../components/CategoryCard';
import FeaturedDishes from '../components/FeaturedDishes';
import { Search, ShoppingBag, Crown, CheckCircle2, SlidersHorizontal, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

const MenuPage = () => {
  const [searchParams] = useSearchParams();
  const tableNumber = searchParams.get('table');
  
  const { menu, cart, cartTotal, placeOrder } = useStore();
  
  // Navigation State
  const [isLandingView, setIsLandingView] = useState(true);
  
  // Filter States (for Dish Listing View)
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All"); // All, Veg, Non-Veg
  const [specialFilter, setSpecialFilter] = useState(null); // Bestseller, Spicy, Chef Special
  
  // Cart & Modal States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Scroll to top when changing views
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [isLandingView, activeCategory]);

  const handleCategorySelect = (categoryName) => {
    setActiveCategory(categoryName);
    setIsLandingView(false);
  };

  const handleBackToCategories = () => {
    setIsLandingView(true);
    setActiveCategory("All");
    setSearchQuery("");
    setActiveFilter("All");
    setSpecialFilter(null);
  };

  // Filter Menu
  const filteredMenu = useMemo(() => {
    return menu.filter(dish => {
      if (!dish.available) return false;
      
      // Category match
      if (activeCategory !== "All" && dish.category !== activeCategory) return false;
      
      // Search match
      if (searchQuery && !dish.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      
      // Veg/Non-Veg match
      if (activeFilter === "Veg" && !dish.isVeg) return false;
      if (activeFilter === "Non-Veg" && dish.isVeg) return false;
      
      // Special filters
      if (specialFilter) {
        if (!dish.tags?.includes(specialFilter)) return false;
      }
      
      return true;
    });
  }, [menu, activeCategory, searchQuery, activeFilter, specialFilter]);

  const handleCheckout = (instructions) => {
    const order = placeOrder(tableNumber || "Takeaway", instructions);
    if (order) {
      setIsCartOpen(false);
      setShowSuccessModal(true);
      setTimeout(() => setShowSuccessModal(false), 4000);
    }
  };

  return (
    <div className="min-h-screen bg-black-800 pb-24 md:pb-0 relative">
      {/* Premium Header */}
      <header className="sticky top-0 z-30 bg-black-900/90 backdrop-blur-md border-b border-gold-500/10 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div 
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => setIsLandingView(true)}
            >
              <Crown className="w-8 h-8 text-gold-500" />
              <div>
                <h1 className="text-xl md:text-2xl font-serif gold-gradient-text tracking-wide">
                  Halima Hotel
                </h1>
                <p className="text-[10px] md:text-xs text-ivory-200 uppercase tracking-[0.2em] opacity-80">
                  Royal Mughlai Dining
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="hidden md:flex flex-col items-end mr-4">
                <span className="text-xs text-ivory-200">Table</span>
                <span className="text-lg font-bold text-gold-400">{tableNumber || 'Takeaway'}</span>
              </div>
              
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 md:p-3 bg-black-800 rounded-full border border-gold-500/30 text-gold-400 hover:bg-black-700 transition-colors shadow-[0_0_10px_rgba(212,175,55,0.1)]"
              >
                <ShoppingBag className="w-5 h-5 md:w-6 md:h-6" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gold-500 text-black-900 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {cart.reduce((total, item) => total + item.quantity, 0)}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          {isLandingView ? (
            <motion.div 
              key="landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Hero Section */}
              <div className="mb-12 text-center py-10 border-b border-black-600/50">
                <Crown className="w-12 h-12 text-gold-500 mx-auto mb-6 opacity-80" />
                <h2 className="text-4xl md:text-5xl font-serif text-ivory-100 mb-4">
                  Welcome to <span className="gold-gradient-text">Halima Hotel</span>
                </h2>
                <p className="text-ivory-200 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed mb-6">
                  Experience the rich, authentic flavours of royal Mughlai, North Indian, and Tandoor delicacies crafted to perfection.
                </p>
                <div className="inline-block bg-black-900/50 border border-gold-500/20 px-6 py-2 rounded-full backdrop-blur-sm">
                  <span className="text-gold-400 text-sm tracking-widest uppercase font-medium">
                    Table {tableNumber || 'Takeaway'}
                  </span>
                </div>
              </div>

              {/* Featured Dishes */}
              <FeaturedDishes />

              {/* Categories Grid */}
              <div className="mb-6">
                <h2 className="text-2xl font-serif text-ivory-100 mb-6 border-b border-black-600 pb-2 inline-block">
                  Explore Menu
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categories.map(category => (
                    <CategoryCard 
                      key={category.name} 
                      category={category} 
                      onClick={() => handleCategorySelect(category.name)} 
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="listing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Back Button & Title */}
              <div className="flex items-center gap-4 mb-8">
                <button 
                  onClick={handleBackToCategories}
                  className="bg-black-900 border border-black-600 p-2 rounded-full text-ivory-200 hover:text-gold-400 hover:border-gold-500/50 transition-all shrink-0"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <h2 className="text-3xl font-serif text-ivory-100">{activeCategory === "All" ? "Full Menu" : activeCategory}</h2>
              </div>

              {/* Search & Filters Row */}
              <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-grow">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ivory-200/50" />
                  <input 
                    type="text" 
                    placeholder="Search dishes..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-black-900 border border-black-600 rounded-xl py-3 pl-12 pr-4 text-ivory-100 placeholder-ivory-200/30 focus:outline-none focus:border-gold-500/50 transition-colors shadow-inner"
                  />
                </div>
                
                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 md:pb-0">
                  {["All", "Veg", "Non-Veg"].map(filter => (
                    <button
                      key={filter}
                      onClick={() => setActiveFilter(filter)}
                      className={clsx(
                        "px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all border",
                        activeFilter === filter 
                          ? "bg-gold-500 text-black-900 border-gold-500 shadow-[0_0_10px_rgba(212,175,55,0.2)]" 
                          : "bg-black-900 text-ivory-200 border-black-600 hover:border-gold-500/30"
                      )}
                    >
                      {filter}
                    </button>
                  ))}
                  
                  <div className="w-px h-8 bg-black-600 mx-1 self-center hidden md:block"></div>
                  
                  {["Bestseller", "Chef Special", "Spicy"].map(filter => (
                    <button
                      key={filter}
                      onClick={() => setSpecialFilter(specialFilter === filter ? null : filter)}
                      className={clsx(
                        "px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all border flex items-center gap-1",
                        specialFilter === filter 
                          ? "bg-black-800 text-gold-400 border-gold-400 shadow-[0_0_10px_rgba(212,175,55,0.2)]" 
                          : "bg-black-900 text-ivory-200 border-black-600 hover:border-gold-500/30"
                      )}
                    >
                      <SlidersHorizontal className="w-3 h-3" />
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category Chips (Sticky) */}
              <div className="sticky top-20 z-20 bg-black-800/95 backdrop-blur py-4 mb-6 -mx-4 px-4 sm:mx-0 sm:px-0 border-b border-black-600/30">
                <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x">
                  <button
                    onClick={() => setActiveCategory("All")}
                    className={clsx(
                      "snap-start shrink-0 px-6 py-2.5 rounded-full text-sm font-medium transition-all border",
                      activeCategory === "All"
                        ? "bg-gold-500 text-black-900 border-gold-500"
                        : "bg-black-900 text-ivory-200 border-black-600 hover:border-gold-500/30"
                    )}
                  >
                    All Menu
                  </button>
                  {categories.map(category => (
                    <button
                      key={category.name}
                      onClick={() => setActiveCategory(category.name)}
                      className={clsx(
                        "snap-start shrink-0 px-6 py-2.5 rounded-full text-sm font-medium transition-all border",
                        activeCategory === category.name
                          ? "bg-gold-500 text-black-900 border-gold-500 shadow-[0_0_15px_rgba(212,175,55,0.3)]"
                          : "bg-black-900 text-ivory-200 border-black-600 hover:border-gold-500/30"
                      )}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Menu Grid */}
              {filteredMenu.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredMenu.map(dish => (
                    <DishCard key={dish.id} dish={dish} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-black-900/50 rounded-2xl border border-black-600 border-dashed">
                  <Crown className="w-12 h-12 text-black-600 mx-auto mb-4" />
                  <p className="text-ivory-200/50 text-lg">No dishes found matching your criteria.</p>
                  <button 
                    onClick={() => {
                      setSearchQuery("");
                      setActiveFilter("All");
                      setSpecialFilter(null);
                    }}
                    className="mt-4 text-gold-400 hover:text-gold-300 underline underline-offset-4"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Floating Checkout Button (Mobile Only) */}
      <AnimatePresence>
        {cart.length > 0 && !isCartOpen && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-4 right-4 z-40 md:hidden"
          >
            <button
              onClick={() => setIsCartOpen(true)}
              className="w-full bg-gold-500 text-black-900 rounded-2xl p-4 flex justify-between items-center shadow-[0_10px_30px_rgba(212,175,55,0.3)]"
            >
              <div className="flex items-center gap-3 font-medium">
                <span className="bg-black-900 text-gold-500 w-8 h-8 rounded-full flex items-center justify-center text-sm">
                  {cart.reduce((total, item) => total + item.quantity, 0)}
                </span>
                <span>View Cart</span>
              </div>
              <div className="font-bold">
                ₹{cartTotal()}
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Panel */}
      <Cart 
        tableNumber={tableNumber} 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        onCheckout={handleCheckout}
      />

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black-900/80 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-black-800 border border-gold-500/30 rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600"></div>
              
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="w-20 h-20 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle2 className="w-10 h-10 text-gold-500" />
              </motion.div>
              
              <h3 className="text-2xl font-serif text-ivory-100 mb-2">Order Placed!</h3>
              <p className="text-ivory-200 mb-6">
                Your order has been sent to the kitchen for Table {tableNumber || 'Takeaway'}.
              </p>
              <p className="text-sm text-gold-400">
                Please wait while we prepare your royal meal.
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default MenuPage;
