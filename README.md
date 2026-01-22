# Flight Searcher

A modern, responsive flight search engine built with Next.js, showcasing real-time data visualization and advanced filtering capabilities.

## 📋 Project Overview

This project is a technical assessment demonstrating the implementation of a production-ready flight search interface. Drawing inspiration from Google Flights for functionality while applying custom design and UX improvements, this application delivers a modern and intuitive user experience.

## 🎯 Key Features

### Core Requirements

- **Search & Results Interface**
  - Comprehensive search inputs (Origin, Destination, Departure/Return Dates, Passengers, Class)
  - Clear, organized display of flight search results
  - Real-time flight data from Amadeus Self-Service API

- **Live Price Graph**
  - Interactive price trend visualization
  - Real-time updates based on active filters
  - Built with modern charting libraries (Recharts/D3)

- **Complex Filtering System**
  - Multiple simultaneous filters (Stops, Price Range, Airlines, Duration, Time of Day)
  - Instant updates to both flight list and price graph
  - Smooth, responsive filter interactions

- **Responsive Design**
  - Fully optimized for mobile devices
  - Seamless desktop experience
  - Adaptive layouts and touch-friendly controls

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **UI Components:** shadcn/ui
- **Styling:** Tailwind CSS
- **Data Visualization:** Recharts
- **API:** Duffel API
- **State Management:** React Query (TanStack Query)
- **Package Manager:** pnpm

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- pnpm installed (`npm install -g pnpm`)
- Duffel API access token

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

```
DUFFEL_ACCESS_TOKEN=your_duffel_access_token
```

Get your access token from the [Duffel Dashboard](https://app.duffel.com/).

4. Run the development server

```bash
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```er/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── flights/       # Flight search endpoints
│   │   └── locations/     # Location search endpoints
│   ├── results/           # Search results page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── date-picker.tsx   # Date selection component
│   ├── flight-results.tsx # Flight results display
│   ├── flight-search-form.tsx # Search form
│   ├── location-input.tsx # Location autocomplete
│   └── ...
├── hooks/                 # Custom React hooks
│   └── use-flight-search.ts # Flight search logic
├── lib/                   # Utilities and helpers
│   ├── duffel.ts         # Duffel API client
│   ├── types/            # TypeScript type definitions
│   └── utils.ts          # Utility functions
├── providers/             # React context providers and helpers
│   └── page.tsx          # Main page
├── public/               # Static assets
└── ...config files
```

## 🔑 API Integration

Duffel API](https://duffel.com/) which provides:

- **Flight Offers Search:** Create offer requests and search for flights across multiple airlines
- **Places API:** Search for airports and cities worldwide
- **Real-time Pricing:** Up-to-date flight pricing and availability
- **Comprehensive Flight Details:** Full itinerary information including segments, layovers, and cabin details
- **Multiple Airlines:** Access to a wide range of airline content through a single API

### Why Duffel?

Duffel provides a modern, reliable flight booking API with:

- Simple authentication using Bearer tokens
- Comprehensive documentation
- High availability and reliability
- Rich flight content from multiple providers
- Production-ready infrastructure
- Comprehensive flight details

## 🎨 Design Philosophy

- **Modern & Clean:** Minimalist interface with focus on usability
- **Performance First:** Optimized rendering and data fetching
- **Accessibility:** WCAG compliant with keyboard navigation support
- **Mobile-First:** Responsive design that works seamlessly across devices

## 📝 License

This project is created for assessment purposes.

---

Built with ❤️ using Next.js
