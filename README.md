# Interactive Shipping Calculator

A modern, responsive web application for calculating shipping rates in real-time. Built with React, TypeScript, and Styled Components, featuring a multi-step form wizard and instant quote generation.

## 🚀 Tech Stack

- **Framework**: React + Vite
- **Language**: TypeScript
- **Styling**: Styled Components + Design Tokens (Theming)
- **Forms & Validation**: React Hook Form + Zod
- **State Management**: React Context API
- **Icons**: Lucide React
- **Routing**: React Router DOM

## 🛠️ Setup Instructions

Follow these steps to get the project running locally:

### 1. Installation

Clone the repository and install dependencies:

```bash
npm install
```

### 2. Running the Development Server

Start the local development server:

```bash
npm run dev
```

The app will be available at [http://localhost:5173](http://localhost:5173).

### 3. Building for Production

To build the application for production deployment:

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## ✨ Key Features

### Multi-Step Wizard
A synchronized three-step form process:
1.  **Origin**: Select collection country and city.
2.  **Destination**: Select delivery country and city.
3.  **Package**: Input weight and dimensions with real-time validation.

### Real-Time Context State
The application utilizes a global `QuoteContext` to synchronize form data across the application instantly.
- **Debounced Updates**: State updates are debounced (300ms) to ensure performance and prevent unnecessary re-renders while typing.

### Dynamic Results Engine
- **Mock Rate Calculation**: Simulates courier API calls to generate realistic shipping options based on weight and distance.
- **Smart Sorting**: Automatically identifies and highlights the "Fastest" and "Cheapest" options.
- **Responsive Layout**: Results are displayed in a responsive grid that adapts from mobile (1 column) to desktop (3 columns).

### Design System
- **Theming**: Implements a `theme.ts` file with centralized design tokens for colors, spacing, and typography.
- **Styled Components**: All UI elements are built using styled-components for scoped, dynamic CSS.
- **Mobile First**: Fully responsive design with specific optimizations for mobile viewports (e.g., stacked layouts, touch-friendly buttons).

## 📂 Project Structure

```
src/
├── components/
│   ├── form/          # Multi-step form components (Origin, Destination, Package)
│   ├── ResultsSection # Courier results grid and cards
│   └── ShipmentSummary # Live summary sidebar
├── contexts/          # Global state (QuoteContext)
├── pages/             # Route pages (Index, NotFound)
├── theme.ts           # Design tokens and theme configuration
└── App.tsx            # Main application entry
```

## Performance Considerations

## 🧠 Engineering Strategy & Optimization

### Q: How would you handle 3rd-party API failures (e.g., DHL Service Down)?

- **Graceful UI Handling**: The system will not break the UI. Other available couriers will still be displayed.
- **User Feedback**: The failed courier will show a clear “Currently unavailable” status.
- **Robust Error Handling**: API calls are wrapped in `try/catch` with proper timeout handling.
- **Normalization**: Errors are normalized into a consistent response format.
- **Resilience**: Optional retry logic (with exponential backoff) can be applied for transient failures.
- **Monitoring**: Errors should be logged to services for monitoring in production.

### Q: How do you optimize for users on slow 3G connections?
To ensure accessibility in emerging markets, I prioritize bundle size reduction and critical rendering path optimization:
- **Code Splitting & Lazy Loading**: Using `React.lazy` and `Suspense` to split the code by route or heavy component. This ensures the user only downloads the JavaScript required for the current view.
- **Tree Shaking**: configuring the build tool (Vite/Webpack) to eliminate dead code and unused exports from libraries.
- **Modern Image Formats**: Serving images in WebP or AVIF formats and using SVGs for icons to drastically reduce payload size.
- **Compression**: Enabling Gzip or Brotli compression on the server (e.g., Nginx or Vercel edge) can reduce text-based asset size by up to 70%.
