# Slitting Optimization System

A modern web application for optimizing steel coil assignments to slitting lines with intelligent slit pattern generation and waste minimization.

## Features

- **Coil Management**: Add and manage steel coil inventory with width, length, thickness, and weight parameters
- **Order Management**: Handle slitting orders with slit width, length, and quantity requirements
- **Line Configuration**: Configure slitting lines with capacity, speed, and slit constraints
- **Optimization Engine**: Intelligent algorithm for optimal coil-to-line assignments
- **Slit Pattern Generation**: Automatic calculation of optimal slit patterns
- **Waste Analysis**: Comprehensive side scrap and end scrap calculations
- **RM Forecasting**: Recommendations for raw material purchases
- **Real-time Dashboard**: Visual analytics and utilization metrics

## Tech Stack

- **Framework**: Next.js 16 with React 19
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **TypeScript**: Full type safety
- **State Management**: React Context API
- **Data Persistence**: Local Storage

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd steel-service-center-optimization-slitting
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. **Setup Lines**: Configure your slitting lines with specifications
2. **Add Coils**: Input available coil inventory 
3. **Create Orders**: Add slitting requirements
4. **Run Optimization**: Generate optimal assignments
5. **Review Results**: Analyze utilization and waste metrics
6. **Check Forecasting**: View RM purchase recommendations

## Project Structure

```
├── app/                    # Next.js app directory
├── components/
│   ├── slitting/          # Slitting-specific components
│   └── ui/                # Reusable UI components
├── lib/                   # Utility functions
└── hooks/                 # Custom React hooks
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## License

© 2025 Designed by Sundram Pandey - Uttam Innovative Solution Pvt. Ltd.
