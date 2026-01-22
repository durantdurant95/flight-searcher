# Flight Searcher

A modern, responsive flight search application built with Next.js 16, featuring real-time data visualization, advanced filtering, and an intuitive user experience.

## 📋 Project Overview

This is a production-ready flight search interface that combines powerful search capabilities with elegant data visualization. The application provides real-time flight search with interactive charts and comprehensive filtering options, delivering a seamless user experience across all devices.

## ✨ Features

### 🔍 Smart Search Interface

- **Auto-search functionality** - Automatically updates results as you modify search parameters (like Google Flights)
- **Comprehensive search inputs** - Origin, Destination, Departure/Return Dates, Passengers (Adults/Children/Infants), Travel Class
- **Location autocomplete** - Real-time airport and city suggestions powered by Duffel Places API
- **Date validation** - Smart date pickers with minimum date constraints
- **URL state management** - Shareable URLs with all search parameters preserved
- **Search button auto-hide** - Clean interface that hides the search button after initial search

### 📊 Interactive Data Visualization

Two dynamic charts that update in real-time:

1. **Price by Airline Chart** (Bar Chart)
   - Average, minimum, and maximum prices per airline
   - Sorted by price for easy comparison
   - Shows flight count per airline
   - Interactive tooltips with detailed breakdowns

2. **Duration vs Price Chart** (Scatter Plot)
   - Visualizes the relationship between flight duration and price
   - Color-coded by number of stops (Direct/1 Stop/2+ Stops)
   - Helps identify the best value flights at a glance
   - Interactive tooltips showing airline, duration, price, and stops

### 🎛️ Advanced Filtering & Sorting

**Sort Options:**

- Price (Low to High)
- Duration (Shortest first)
- Departure Time (Earliest first)
- Number of Stops (Fewest first)

**Filter Options:**

- **Airlines** - Toggle-based multi-select with shadcn UI components
- **Max Stops** - Radio group (Direct only, 1 stop max, 2 stops max, Any)
- **Departure Time** - Radio group (Morning 5am-12pm, Afternoon 12pm-5pm, Evening 5pm-9pm, Night 9pm-5am)
- **Price Range** - Dual-handle slider with dynamic min/max based on results

**Filter Features:**

- Collapsible filter panel to save space
- Active filter count badge
- One-click "Reset All" button
- Real-time results update
- Empty state when no flights match filters

### 🎨 Professional UI/UX

- **Skeleton loaders** - Comprehensive loading states for all components
- **Error handling** - Graceful error states with retry options
- **Empty states** - Clear messaging when no results are found
- **Responsive design** - Fully optimized for mobile, tablet, and desktop
- **Dark mode support** - Complete theme support with custom color palette
- **Smooth animations** - Polished transitions and interactions
- **Accessibility** - Proper ARIA labels and keyboard navigation support

### ⚡ Performance Optimizations

- **React Query** - Smart caching and background refetching
- **Debounced search** - 300ms debounce on auto-search to prevent excessive API calls
- **Memoization** - Strategic use of useMemo and useCallback
- **Result limiting** - Shows top 15 results for optimal performance
- **Client-side filtering** - Fast, responsive filter operations

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router with React Server Components)
- **Language:** TypeScript (strict mode)
- **UI Components:** shadcn/ui (Radix UI primitives)
- **Styling:** Tailwind CSS v4 with custom theme
- **Data Visualization:** Recharts
- **API Integration:** Duffel API v2
- **State Management:** TanStack Query (React Query)
- **Icons:** Hugeicons
- **Date Handling:** date-fns
- **Package Manager:** pnpm

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- pnpm installed (`npm install -g pnpm`)
- Duffel API access token ([Get one here](https://app.duffel.com/))

### Installation

1. Clone the repository

```bash
git clone <repository-url>
cd flight-searcher
```

2. Install dependencies

```bash
pnpm install
```

3. Set up environment variables

```bash
cp .env.example .env.local
```

Add your Duffel API access token to `.env.local`:

```env
DUFFEL_ACCESS_TOKEN=your_duffel_access_token_here
```

4. Run the development server

```bash
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
flight-searcher/
├── app/                          # Next.js app directory
│   ├── api/                      # API routes
│   │   ├── flights/search/       # Flight search endpoint
│   │   └── locations/search/     # Location autocomplete endpoint
│   ├── globals.css               # Global styles and theme
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/                   # React components
│   ├── ui/                       # shadcn/ui base components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── slider.tsx
│   │   ├── radio-group.tsx
│   │   ├── toggle.tsx
│   │   └── ...
│   ├── date-picker.tsx           # Custom date picker
│   ├── duration-price-chart.tsx  # Scatter plot chart
│   ├── flight-charts.tsx         # Tabs wrapper for charts
│   ├── flight-filters.tsx        # Filter controls
│   ├── flight-results.tsx        # Results list with filtering
│   ├── flight-search-form.tsx    # Main search form
│   ├── home-page.tsx             # Home page component
│   ├── location-input.tsx        # Location autocomplete
│   ├── price-chart.tsx           # Bar chart
│   ├── skeletons.tsx             # Loading skeletons
│   └── ...
├── hooks/                        # Custom React hooks
│   └── use-flight-search.ts      # Flight search state management
├── lib/                          # Utilities and configurations
│   ├── duffel.ts                 # Duffel API client
│   ├── types/
│   │   └── duffel.ts             # TypeScript type definitions
│   └── utils.ts                  # Utility functions
├── providers/                    # React context providers
│   ├── query-provider.tsx        # React Query setup
│   └── theme-provider.tsx        # Theme provider
└── public/                       # Static assets
```

## 🔑 API Integration - Duffel

This application uses the [Duffel API](https://duffel.com/) for flight data:

### Key Endpoints Used:

1. **Offer Requests** (`POST /air/offer_requests`)
   - Creates flight search requests
   - Returns up-to-date flight offers from multiple airlines
   - Supports round-trip and one-way searches
   - Handles passenger types (adults, children, infants)
   - Respects cabin class preferences

2. **Places Suggestions** (`GET /places/suggestions`)
   - Airport and city autocomplete
   - Real-time location search
   - Returns IATA codes and geographic data

### API Features:

- Bearer token authentication
- REST API with JSON responses
- Comprehensive flight details (segments, layovers, carriers)
- Real-time pricing and availability
- Multiple airline support
- Production-ready reliability

### Rate Limiting:

- Results limited to top 15 flights for performance
- Debounced auto-search (300ms) to prevent excessive requests
- Smart caching with React Query

## 🎯 Key Technical Decisions

1. **Duffel API over Amadeus** - Switched from Amadeus due to infrastructure issues; Duffel provides more reliable service and simpler integration

2. **Client-side filtering** - All filters/sorting applied client-side for instant responsiveness without additional API calls

3. **Auto-search with debouncing** - Provides Google Flights-like UX while being mindful of API rate limits

4. **Memoization strategy** - Heavy use of useMemo/useCallback to prevent unnecessary re-renders and maintain performance

5. **Derived state over synced state** - Used computed values instead of useEffect for better React patterns and compiler optimization

6. **Comprehensive skeletons** - Detailed loading states that match final content layout for better perceived performance

## 🎨 Design System

- **Color Palette:** Custom oklch-based colors for consistent theming
- **Typography:** Geist Sans for clean, modern text
- **Components:** shadcn/ui for production-ready, accessible components
- **Spacing:** Consistent Tailwind spacing scale
- **Animations:** Subtle transitions for polished interactions

## 🚧 Future Enhancements

- [ ] Flight comparison (side-by-side)
- [ ] Price alerts and tracking
- [ ] User authentication and saved searches
- [ ] Booking integration
- [ ] Historical price data visualization
- [ ] Multi-city search support
- [ ] Carbon footprint display
- [ ] Airline reviews and ratings

## 📝 Notes

- This project was built as a technical assessment
- API results are limited to 15 flights for optimal performance
- Duffel test environment may have limited airline inventory

---

**Built with** ❤️ **using Next.js 16, TypeScript, and shadcn/ui**
