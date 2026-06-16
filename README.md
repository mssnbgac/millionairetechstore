# TechStore - AI-Powered E-Commerce Platform

A modern, responsive e-commerce application with intelligent AI-powered product recommendations and a complete shopping experience.

## 🎯 Features

### Core E-Commerce Functionality
- **Product Browsing**: Clean grid layout with 12 diverse tech products
- **Shopping Cart**: Fully functional cart with quantity management
- **Toast Notifications**: Real-time feedback for user actions
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Interactive UI**: Smooth hover effects and animations

### 🤖 AI-Powered Features

#### 1. Smart Product Recommendations
- **Cart-Based Suggestions**: Analyzes your cart to recommend complementary products
- **Personalized Picks**: Tailored suggestions based on browsing history
- **Trending Products**: AI-ranked products by popularity and ratings
- **Similar Products**: Category and price-based matching

#### 2. Intelligent Insights
- **Dynamic AI Banner**: Context-aware messages that adapt to shopping behavior
- **Product Badges**: Auto-generated "Trending" and "Top Rated" indicators
- **In-Cart Recommendations**: Mini suggestions directly in the cart sidebar

#### 3. Visual AI Indicators
- **Header Badge**: "AI Powered" indicator with pulsing animation
- **Recommendation Sections**: Multiple AI-curated product sections
- **Feature Showcase**: Highlighted AI capabilities section

## 🏗️ Architecture

### Components

#### AI Components
- `AIRecommendations.tsx` - Displays AI-curated product sections
- `AIInsightsBanner.tsx` - Shows contextual AI insights
- `AIFeatureShowcase.tsx` - Highlights AI capabilities

#### Core Components
- `Header.tsx` - Navigation with cart indicator
- `Hero.tsx` - Hero section
- `ProductGrid.tsx` - Main product display
- `ProductCard.tsx` - Individual product cards with AI badges
- `ShoppingCart.tsx` - Cart sidebar with recommendations
- `Footer.tsx` - Footer section

#### Utilities
- `aiRecommendations.ts` - Core AI recommendation algorithms

### AI Recommendation Engine

The recommendation system uses a sophisticated scoring algorithm:

```typescript
Similarity Score = 
  Category Match (40 pts) +
  Price Proximity (30 pts) +
  Rating Similarity (15 pts) +
  Sale Status (10 pts) +
  Diversity Factor (5 pts)
```

#### Complementary Product Logic
- Products are cross-referenced based on category relationships
- E.g., Smartphones complement Audio, Wearables, and Tablets

#### Personalization Algorithm
- **Cart Items**: 2x weight
- **Viewed Products**: 1x weight  
- **Recency Boost**: More recent interactions weighted higher
- **Quality Boost**: High-rated products prioritized
- **Sale Boost**: On-sale items get additional score

## 🎨 Design

- **Tailwind CSS**: Utility-first styling
- **Motion/React**: Smooth animations and transitions
- **Lucide Icons**: Modern, consistent iconography
- **Radix UI**: Accessible component primitives

## 📱 User Experience

### Shopping Flow
1. Browse products with AI-powered trending/top-rated badges
2. View AI insights banner with personalized messages
3. Add products to cart with toast feedback
4. See AI recommendations in cart sidebar
5. Explore personalized recommendation sections

### AI Recommendations Display
- **Trending Now**: High-traffic, popular products
- **Recommended for You**: Based on cart contents (shown when cart has items)
- **Picked Just for You**: Personalized based on all interactions

## 🚀 Technical Highlights

- **Performance**: `useMemo` for efficient AI calculations
- **State Management**: React hooks for cart and browsing history
- **Type Safety**: Full TypeScript implementation
- **Accessibility**: Radix UI primitives for keyboard navigation
- **Animations**: Framer Motion for smooth transitions

## 📊 Data Tracking

The app tracks:
- **Cart Items**: For cart-based recommendations
- **Viewed Products**: Last 10 products interacted with
- **Shopping Patterns**: Cart value, category diversity

## 🎯 AI Insight Messages

The AI adapts messages based on:
- Empty cart → Trending suggestions
- Diverse categories → Complementary products
- High cart value ($1000+) → Premium accessories
- Default → General cart-based suggestions

## 🛠️ Technologies Used

- React 18
- TypeScript
- Tailwind CSS
- Motion (Framer Motion)
- Radix UI
- Lucide Icons
- Sonner (Toast notifications)

## 📝 Notes

- All AI algorithms run client-side (no backend required)
- Recommendations update in real-time as you shop
- Products are mock data with real Unsplash images
- Fully responsive and mobile-friendly

---

**Built with AI-Powered Intelligence** ✨
