# Halima Hotel QR Menu & KOT System - Project Context

## 1. Project Overview

**What the app does:**
The Halima Hotel app is a complete front-end solution for a modern restaurant's digital ordering system. It provides a customer-facing QR menu, a Kitchen Order Ticket (KOT) dashboard, and an Admin panel to manage menu items.

**Who it is for:**
- **Customers**: To easily browse the menu, add items to a cart, and place orders directly from their tables.
- **Kitchen Staff**: To view, accept, and manage incoming orders in real-time.
- **Restaurant Admin/Owner**: To manage menu availability, view daily statistics, and oversee operations.

**Why it exists & Business Problem Solved:**
It bridges the gap between the dining table and the kitchen without needing physical menus or immediate waiter intervention for order placement. It solves the problem of slow order taking, lost paper KOTs, and outdated physical menus.

**Current Scope:**
A fully functional frontend prototype powered by `localStorage` state management that simulates real-time cross-tab synchronization.

**Future Scope:**
Integration with a real backend (e.g., Node.js + PostgreSQL) for persistent database storage, authentication, payment gateways, and advanced reporting.

---

## 2. Tech Stack

- **Frontend Framework**: React + Vite (Fast, efficient, excellent for Single Page Applications).
- **Styling Approach**: Tailwind CSS v4 using a custom premium design system (black, charcoal, champagne gold, ivory).
- **Routing**: React Router DOM (`react-router-dom`) for handling multi-page navigation.
- **State Management**: Zustand, used to manage global state (cart, menu, orders).
- **Mock Data Approach**: Local mock data file (`src/data/mockMenu.js`) for initial population.
- **LocalStorage Usage**: Zustand `persist` middleware synchronizes state across browser tabs, effectively simulating a real-time backend.
- **Backend/Database Status**: None currently. Everything is frontend-driven.
- **Dependencies**: `lucide-react` (icons), `framer-motion` (animations), `clsx` & `tailwind-merge` (utility classes).

---

## 3. Complete Folder Structure

```text
/Users/srujan/Downloads/halima
├── index.html               # Main HTML entry point
├── package.json             # Dependencies and scripts
├── vite.config.js           # Vite configuration with Tailwind plugin
├── src/
│   ├── App.jsx              # Main Router component
│   ├── main.jsx             # React rendering entry point
│   ├── index.css            # Global CSS, Tailwind v4 theme variables
│   ├── components/          # Reusable UI components
│   │   ├── Cart.jsx
│   │   ├── CategoryCard.jsx
│   │   ├── DishCard.jsx
│   │   └── FeaturedDishes.jsx
│   ├── data/                # Mock data
│   │   └── mockMenu.js
│   ├── pages/               # Route-level components
│   │   ├── AdminPage.jsx
│   │   ├── KitchenPage.jsx
│   │   ├── MenuPage.jsx
│   │   └── QrPage.jsx
│   └── services/            # State management and API (future)
│       └── store.js         # Zustand store with localStorage persistence
```

**Folder Purposes:**
- `src/components`: Holds all reusable UI elements like buttons, cards, and drawers.
- `src/pages`: Holds the main top-level views mapped to React Router routes.
- `src/data`: Contains hardcoded mock arrays used to seed the initial state.
- `src/services`: Handles logic that sits outside the UI layer, such as global state and future API fetching.

---

## 4. File-by-File Explanation

- **`vite.config.js`**
  - **Type**: Config
  - **Purpose**: Configures Vite to use the React and TailwindCSS plugins.
  - **Depends on**: `@vitejs/plugin-react`, `@tailwindcss/vite`

- **`src/index.css`**
  - **Type**: Style
  - **Purpose**: Defines Tailwind v4 theme variables (custom colors: gold, black, ivory), imports fonts (Playfair Display, Inter), and holds custom utility classes (`.premium-card`).

- **`src/services/store.js`**
  - **Type**: Utility/State
  - **Purpose**: The Zustand store handling the entire application state (cart, orders, menu). Uses `persist` middleware to save to `localStorage` under the key `halima-hotel-storage`.
  - **Exports**: `useStore` hook.

- **`src/data/mockMenu.js`**
  - **Type**: Data
  - **Purpose**: Provides initial mock data for dishes and categories.
  - **Exports**: `mockMenu` (array of objects), `categories` (array of objects).

- **`src/components/DishCard.jsx`**
  - **Type**: Component (Frontend)
  - **Purpose**: Displays a single dish with its image, tags, and price. Contains the Add to Cart and quantity adjustment controls.
  - **Depends on**: `useStore`

- **`src/components/CategoryCard.jsx`**
  - **Type**: Component (Frontend)
  - **Purpose**: Displays a luxurious category card with an image background and item count for the menu landing page.

- **`src/components/FeaturedDishes.jsx`**
  - **Type**: Component (Frontend)
  - **Purpose**: A horizontal scrollable section highlighting top dishes (Chef Specials, Bestsellers).

- **`src/components/Cart.jsx`**
  - **Type**: Component (Frontend)
  - **Purpose**: A slide-out panel showing cart contents, total amount, special instructions field, and the checkout button.

- **`src/pages/MenuPage.jsx`**
  - **Type**: Page (Frontend)
  - **Purpose**: The main customer interface. Handles the "Landing View" (hero + categories) and the "Dish Listing View" (filtered dishes + cart).
  - **Depends on**: `CategoryCard`, `FeaturedDishes`, `DishCard`, `Cart`, `useStore`.

- **`src/pages/KitchenPage.jsx`**
  - **Type**: Page (Frontend)
  - **Purpose**: The KOT dashboard for chefs to view and update order statuses.
  - **Depends on**: `useStore`.

- **`src/pages/AdminPage.jsx`**
  - **Type**: Page (Frontend)
  - **Purpose**: Admin dashboard showing revenue, active dishes, and a table to toggle menu item availability.
  - **Depends on**: `useStore`.

- **`src/pages/QrPage.jsx`**
  - **Type**: Page (Frontend)
  - **Purpose**: Generates visual QR cards representing table links.

---

## 5. App Pages / Panels

### A. Customer QR Menu Page
- **Route**: `/menu?table=5`
- **Purpose**: Let customers browse the menu and place orders.
- **User type**: Customer
- **Main UI sections**: Premium Hero Header, Featured Dishes, Category Grid, Dish Listing View, Cart Panel.
- **Table number handling**: Extracted from URL query parameters.
- **Category landing flow**: Customers start on a landing page showing elegant Category Cards.
- **Dish listing flow**: Clicking a category opens a pre-filtered list of dishes with a "Back to Categories" button.
- **Search and filters**: Available inside the Dish Listing view (Veg, Non-Veg, Bestseller, etc.).
- **Cart flow**: Sticky bottom button on mobile opens a side-panel/drawer to view items and modify quantities.
- **Order placement flow**: Includes an optional "Special Instructions" textarea before placing the order.
- **Success state**: A beautiful animated modal pops up confirming the order has been sent.
- **Mobile vs Desktop**: Mobile features horizontal scroll categories and a sticky cart button. Desktop utilizes grid layouts and a right-aligned cart panel.

### B. Kitchen KOT Dashboard
- **Route**: `/kitchen`
- **Purpose**: Manage incoming orders.
- **User type**: Kitchen Staff / Chef
- **Order card structure**: Shows Table number, Order ID, Time elapsed, Items with quantities, and Status.
- **Status flow**: `New` -> `Preparing` -> `Ready` -> `Completed` (or `Cancelled`).
- **Filters**: Filter by status (All, New, Preparing, Ready, Completed).
- **Auto-refresh**: Relies on Zustand + localStorage to automatically update when an order is placed from another tab.

### C. Admin Panel
- **Route**: `/admin`
- **Purpose**: Manage menu items and view basic business metrics.
- **User type**: Restaurant Owner / Admin
- **Dashboard stats**: Revenue, Total Orders, Active Dishes.
- **Menu management**: A tabular view of all dishes.
- **Availability toggle**: Allows admin to mark items "Available" or "Unavailable" (immediately reflecting on the customer menu).
- **Mock vs Future data**: Currently uses the local Zustand store. Will eventually be connected to an Admin API.

### D. QR Code Preview Page
- **Route**: `/qr`
- **Purpose**: Visual preview and generation of Table QR codes.
- **How links work**: Simple internal links to `/menu?table=X`.
- **Future plan**: Integration with a real QR generation library to create printable PDFs.

---

## 6. Customer Flow

1. Customer scans the QR on the table.
2. URL opens with the table number (e.g., `/menu?table=5`).
3. Customer sees the Halima Hotel Hero section and Featured Dishes.
4. Customer chooses a Category Card (e.g., "Royal Mughlai Specials").
5. The view shifts to the Dish Listing, pre-filtered to the selected category.
6. Customer browses dishes, adjusts quantities, and adds them to the cart.
7. Customer clicks "View Cart", optionally adds special instructions (e.g., "Make it less spicy").
8. Customer taps "Place Order".
9. **Currently**: The order is saved to `localStorage` via Zustand. **Future**: An API request will be sent to the backend.
10. Kitchen instantly receives the KOT on the Kitchen Dashboard.

---

## 7. Kitchen Flow

1. Kitchen staff keeps the `/kitchen` dashboard open on a tablet or screen.
2. A new order arrives and a "New Order" notification pops up. The card glows gold.
3. Chef reads the table number, items, and special instructions.
4. Chef clicks "Accept & Prep" (Status changes to `Preparing`).
5. Once cooked, Chef clicks "Mark Ready".
6. Once served/picked up, Chef clicks "Complete" to archive the order.

---

## 8. Admin Flow

1. Admin opens the `/admin` dashboard.
2. Views daily stats (Revenue, Orders).
3. Notices an ingredient is out of stock (e.g., Mutton).
4. Scrolls to the Menu Management table, finds "Mutton Rogan Josh".
5. Clicks the "Mark Unavailable" toggle.
6. The item immediately disappears from the customer-facing `/menu`.
7. **Future**: Admin will log in securely and modifications will write to a PostgreSQL database.

---

## 9. Data Model / Mock Data Explanation

### `src/data/mockMenu.js`

**Categories Array**
- `name` (String): e.g., "Biryani"
- `subtitle` (String): e.g., "Fragrant dum-cooked rice classics"
- `image` (String): High-quality Unsplash placeholder URL

**Menu Items Array**
- `id` (Number): Unique identifier
- `name` (String): "Murgh Musallam"
- `category` (String): Must match a category name
- `price` (Number): Integer value in INR (e.g., 699)
- `isVeg` (Boolean): Defines Veg/Non-Veg icon
- `tags` (Array of Strings): e.g., `["Chef Special", "Spicy"]`
- `description` (String): Detailed text
- `image` (String): Dish image URL
- `available` (Boolean): Determines if shown to customers

**Orders (Zustand Store)**
- `id` (String): e.g., "ORD-123456"
- `table` (String/Number): "5"
- `items` (Array): Copies of dish objects + `quantity` property
- `total` (Number): Total calculated price
- `instructions` (String): "No onions"
- `status` (String): "New", "Preparing", "Ready", "Completed", "Cancelled"
- `timestamp` (String): ISO date string

---

## 10. Mock Data vs Real Data Plan

| Feature | Current Data Source | Future Real Data Source | Notes |
|---|---|---|---|
| Menu Items | `mockMenu.js` / Zustand | PostgreSQL `menu_items` table | Replaced by `GET /api/menu` |
| Categories | `mockMenu.js` | PostgreSQL `categories` table | Can be managed via Admin later |
| Cart | Zustand (`localStorage`) | Local State / Session | Frontend state remains, but does not need backend storage until checkout |
| Orders | Zustand (`localStorage`) | PostgreSQL `orders` table | Sent via `POST /api/orders` |
| Kitchen KOT | Zustand (`localStorage`) | WebSocket / Polling API | Requires real-time sync mechanism (Socket.io) |
| Admin Menu Mgmt | Zustand (`localStorage`) | API calls (`PUT /api/admin/...`) | Will require authentication |
| Images | Unsplash URLs | AWS S3 / Cloudinary | Upload flow needed in Admin panel |

---

## 11. LocalStorage / State Explanation

- **Key Used**: `halima-hotel-storage`
- **Data Stored**: Stringified JSON object containing `menu`, `cart`, and `orders`.
- **Writers**: `/menu` writes to `cart` and `orders`. `/admin` writes to `menu`.
- **Readers**: `/kitchen` reads `orders`. `/menu` reads `menu`. `/admin` reads `orders` and `menu`.
- **Simulation**: Because `localStorage` is shared across tabs on the same domain, updating it in one tab instantly triggers a state update in the other tabs via Zustand, simulating a real-time database perfectly for a frontend demo.
- **Production Replacement**: Will be replaced by API calls (Fetch/Axios) and a real-time service like Socket.io or Supabase Realtime.

---

## 12. Component Architecture

- **`MenuPage`**: High-level page managing the Landing vs Listing view toggle.
- **`CategoryCard`**: Premium tappable card used on the landing page. Displays image, text, and item count.
- **`FeaturedDishes`**: Horizontal scrolling container showing "Chef Special" and "Bestseller" items.
- **`DishCard`**: Reusable card showing a single menu item. Includes the core "Add to Cart" logic.
- **`Cart`**: Slide-out panel for order review. Includes special instructions and checkout CTA.
- **`KitchenPage`**: Dashboard grid rendering KOT cards with status buttons.
- **`AdminPage`**: Dashboard table rendering menu rows with toggle actions.

---

## 13. Styling / Design System

- **Color Palette**: 
  - Backgrounds: Matte Black `#050505`, Deep Charcoal `#0B0B0B`.
  - Accents: Champagne/Metallic Gold `#D4AF37`, `#C9A227`.
  - Text: Ivory/Off-White `#F8F3E7`, `#C9C0A8`.
- **Typography**: 
  - Headings: `Playfair Display` (Serif) for a royal feel.
  - Body: `Inter` (Sans-serif) for clean readability.
- **Card Style**: Glassmorphism (`backdrop-blur`), thin gold borders (`border-gold-500/20`), smooth hover elevations.
- **Button Style**: Pill-shaped or rounded corners, gradient gold backgrounds for primary actions.
- **Layout System**: CSS Grid for desktop, horizontal scroll snapping for mobile categories.
- **Rules**: NO brown themes. NO cluttered delivery-app aesthetics. Maintain elegant spacing and a luxury hotel restaurant vibe.

---

## 14. Current Features Checklist

- [x] Premium Category landing page
- [x] Two-step Menu Flow
- [x] Menu filtering & searching
- [x] Functional Cart
- [x] Kitchen dashboard (KOT)
- [x] Admin panel (Availability toggle)
- [x] Mock menu data & LocalStorage Sync
- [ ] Real backend API integration
- [ ] PostgreSQL database
- [ ] Admin Authentication
- [ ] Image uploading

---

## 15. Known Limitations

- **Demo Mode**: The app completely relies on `localStorage`. Clearing browser data wipes all orders and menu changes.
- **Cross-Device Syncing**: Because there is no backend, you cannot view the Kitchen Dashboard on an iPad and place an order on an iPhone. They must be tabs in the same browser on the same device for the demo to sync.
- **Authentication**: Anyone who navigates to `/admin` has full access.
- **Images**: Relies on external Unsplash URLs.

---

## 16. Future Roadmap

- **Phase 1: Frontend Polishing**
  - Dish detail modals (for larger images and deep descriptions).
  - Recommended combos.
- **Phase 2: Backend Integration**
  - Node.js/Express API connection.
  - PostgreSQL database schema implementation.
  - Admin authentication using JWT or NextAuth.
- **Phase 3: Production Features**
  - Real PDF QR Generator.
  - Thermal Printer integration for Kitchen KOTs.
  - Daily sales reports and analytics.
- **Phase 4: Advanced Features**
  - Customer feedback system.
  - Role-based access control (Admin vs Chef vs Waiter).

---

## 17. Suggested Backend Database Schema

- **`menu_items`**: `id`, `name`, `description`, `price`, `category_id`, `is_veg`, `image_url`, `is_available`, `tags`.
- **`categories`**: `id`, `name`, `subtitle`, `image_url`, `display_order`.
- **`orders`**: `id`, `table_number`, `total_amount`, `special_instructions`, `status`, `created_at`, `completed_at`.
- **`order_items`**: `id`, `order_id`, `menu_item_id`, `quantity`, `price_at_time`.
- **`admin_users`**: `id`, `username`, `password_hash`, `role`.

---

## 18. API Integration Plan

**Public Endpoints**
- `GET /api/menu`: Fetch categories and active dishes.
- `POST /api/orders`: Submit a new order from the cart.

**Kitchen Endpoints**
- `GET /api/kitchen/orders`: Fetch active orders (polling or via WebSocket).
- `PATCH /api/kitchen/orders/:id/status`: Update order status.

**Admin Endpoints**
- `POST /api/auth/login`: Issue JWT.
- `GET /api/admin/stats`: Get revenue/order count.
- `PUT /api/admin/menu-items/:id`: Toggle availability or edit price.

*The Zustand `store.js` will be refactored to replace local mutations with Axios/Fetch calls to these endpoints.*

---

## 19. Deployment Plan

- **Hosting**: Hostinger VPS or Vercel (Frontend) + Render/Railway (Backend).
- **Database**: PostgreSQL hosted on the VPS or managed service (Supabase/Neon).
- **Domain/SSL**: Handled via Cloudflare.
- **Environment**: `.env` files for API URLs and JWT secrets.

---

## 20. Rules for Future Development

**For Human Developers and AI Agents:**
1. **READ THIS FILE FIRST** before modifying the project.
2. **DO NOT redesign the theme** without explicit permission. Keep the black/gold premium restaurant identity.
3. **DO NOT use brown.** Keep it deep charcoal, black, and champagne gold.
4. **DO NOT remove working mock data** unless a fully functional backend replacement is ready.
5. **DO NOT break the two-step menu flow** (Landing -> Category view).
6. **Maintain Mobile-First UX** for the Customer Menu, as 99% of customers will order from their phones.
7. Always use the provided Tailwind utility classes (like `.premium-card` and `.gold-gradient-text`) for new components.

---

## 21. Glossary

- **QR Menu**: The digital menu accessed via scanning a code at the table.
- **KOT**: Kitchen Order Ticket. The digital slip the kitchen uses to prepare food.
- **Mock Data**: Hardcoded data used to simulate a database.
- **LocalStorage**: Browser storage used to mimic a persistent backend database.

---

## 22. Final Summary

The Halima Hotel app is a premium, fully-functional frontend prototype of a digital restaurant ordering system. It features a luxurious two-step customer menu, a real-time simulated kitchen dashboard, and an admin management panel. 

**Next Steps**: The immediate next step for this project is to implement a Node.js/PostgreSQL backend and replace the Zustand `localStorage` persistence with real API calls, followed by adding secure authentication for the Admin and Kitchen panels.
