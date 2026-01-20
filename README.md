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
- **API:** Amadeus Self-Service API (Test Environment)
- **State Management:** React Hooks / Context API
- **Package Manager:** pnpm

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- pnpm installed (`npm install -g pnpm`)
- Amadeus API credentials (Client ID & Client Secret)

### Installation

1. Clone the repository

```bash
git clone <repository-url>
cd flight-search-engine
```

2. Install dependencies

```bash
pnpm install
```

3. Set up environment variables

```bash
cp .env.example .env.local
```

Add your Amadeus API credentials to `.env.local`:

```
AMADEUS_CLIENT_ID=your_client_id
AMADEUS_CLIENT_SECRET=your_client_secret
```

4. Run the development server

```bash
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
flight-search-engine/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── components/        # React components
│   ├── lib/              # Utilities and helpers
│   └── page.tsx          # Main page
├── public/               # Static assets
└── ...config files
```

## 🔑 API Integration

This project uses the [Amadeus Self-Service API](https://developers.amadeus.com/) in test mode, which provides:

- Flight offers search
- Airport and city search
- Real-time pricing data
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
