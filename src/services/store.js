import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mockMenu } from '../data/mockMenu';

export const useStore = create(
  persist(
    (set, get) => ({
      // Menu State
      menu: mockMenu,
      updateMenu: (newMenu) => set({ menu: newMenu }),
      toggleDishAvailability: (id) => set((state) => ({
        menu: state.menu.map(dish => 
          dish.id === id ? { ...dish, available: !dish.available } : dish
        )
      })),

      // Cart State
      cart: [],
      addToCart: (dish) => set((state) => {
        const existing = state.cart.find(item => item.id === dish.id);
        if (existing) {
          return {
            cart: state.cart.map(item =>
              item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
            )
          };
        }
        return { cart: [...state.cart, { ...dish, quantity: 1 }] };
      }),
      removeFromCart: (id) => set((state) => ({
        cart: state.cart.filter(item => item.id !== id)
      })),
      updateCartQuantity: (id, quantity) => set((state) => ({
        cart: quantity === 0 
          ? state.cart.filter(item => item.id !== id)
          : state.cart.map(item => item.id === id ? { ...item, quantity } : item)
      })),
      clearCart: () => set({ cart: [] }),
      
      cartTotal: () => get().cart.reduce((total, item) => total + (item.price * item.quantity), 0),

      // Orders State (KOT)
      orders: [],
      placeOrder: (tableNumber, specialInstructions = "") => {
        const { cart, cartTotal } = get();
        if (cart.length === 0) return null;
        
        const newOrder = {
          id: `ORD-${Date.now().toString().slice(-6)}`,
          table: tableNumber,
          items: [...cart],
          total: cartTotal(),
          instructions: specialInstructions,
          status: 'New', // New, Preparing, Ready, Completed, Cancelled
          timestamp: new Date().toISOString()
        };
        
        set((state) => ({ 
          orders: [newOrder, ...state.orders],
          cart: [] // Clear cart after placing order
        }));
        
        return newOrder;
      },
      updateOrderStatus: (orderId, newStatus) => set((state) => ({
        orders: state.orders.map(order => 
          order.id === orderId ? { ...order, status: newStatus } : order
        )
      }))
    }),
    {
      name: 'halima-hotel-storage', // key in local storage
    }
  )
);
