# Reactivities - Client Application

A modern React + TypeScript web application built with Vite for managing activities and events. This is the frontend client for the Reactivities project, designed with Material-UI components and TypeScript for type safety.

## Project Overview

**Reactivities** is a client-side application that provides a user interface for viewing and managing activities. The application fetches activity data from a backend API (running on `https://localhost:4000`) and displays them in a clean, responsive Material-UI interface.

### Key Features

- **Activity Display**: Browse and view a list of activities with details including title, date, description, category, location, and coordinates
- **Modern UI**: Built with Material-UI (MUI) components for a professional appearance
- **Type Safety**: Full TypeScript support with custom type definitions
- **Responsive Design**: Responsive layout using Material-UI Grid and Typography components
- **API Integration**: Axios-based HTTP client for seamless API communication
- **Hot Module Replacement (HMR)**: Fast development experience with instant updates

## Technology Stack

### Frontend Framework & Tooling
- **React 19.2.8**: Latest React with concurrent rendering features
- **TypeScript 6.0.2**: Type-safe JavaScript development
- **Vite 8.2.0**: Next-generation frontend build tool with instant server start
- **ESLint**: Code quality and consistency checking

### UI & Styling
- **Material-UI (MUI) 9.3.1**: Comprehensive React component library
  - `@mui/material`: Core components
  - `@mui/icons-material`: Material Design icons
- **Emotion 11.14**: CSS-in-JS styling solution (dependency of MUI)
- **Roboto Font**: Official Material Design typeface via `@fontsource/roboto`

### HTTP & API
- **Axios 1.19.0**: Promise-based HTTP client for API requests

### Build & Development Tools
- **@vitejs/plugin-react**: React support with Oxc for faster transformations
- **babel-plugin-react-compiler**: React Compiler integration for optimized components
- **vite-plugin-mkcert**: HTTPS support for development with auto-generated certificates
- **TypeScript ESLint**: TypeScript-aware linting rules

## Project Structure

```
clientapp/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Application images and media
│   ├── lib/
│   │   └── type/
│   │       └── index.d.ts  # TypeScript type definitions
│   ├── App.tsx            # Main application component
│   ├── App.css            # Application-wide styles
│   ├── main.tsx           # React app entry point
│   └── index.css          # Global styles
├── package.json           # Project dependencies and scripts
├── vite.config.ts         # Vite configuration
├── tsconfig.json          # TypeScript base configuration
├── tsconfig.app.json      # TypeScript app-specific configuration
├── tsconfig.node.json     # TypeScript Node/build configuration
├── eslint.config.js       # ESLint configuration
├── index.html             # HTML entry point
└── README.md              # This file
```

## Type Definitions

### Activity Type
The application uses a custom `Activity` type for managing activity data:

```typescript
type Activity = {
    id: string
    title: string
    date: string
    description: string
    category: string
    isCancelled: boolean
    city: string
    venue: string
    latitude: number
    longitude: number
}
```

This type is defined in [src/lib/type/index.d.ts](src/lib/type/index.d.ts) and provides type safety across the application.

## Getting Started

### Prerequisites
- **Node.js** 18.0.0 or higher
- **npm** or **yarn** package manager

### Installation

1. Clone or download the project:
```bash
cd clientapp
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server with hot module replacement:

```bash
npm run dev
```

The application will be available at `https://localhost:3000` (HTTPS is enabled via `vite-plugin-mkcert`).

### Building for Production

Build the application with TypeScript checking:

```bash
npm run build
```

This command:
1. Runs TypeScript compiler in project references mode (`tsc -b`)
2. Bundles and optimizes the app with Vite
3. Outputs production-ready files to the `dist/` directory

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

### Linting

Check code quality and TypeScript compliance:

```bash
npm run lint
```

## Application Architecture

### Main Entry Point ([src/main.tsx](src/main.tsx))
- Imports Material Design fonts (Roboto) in multiple weights (300, 400, 500, 700)
- Creates React root and renders the App component in strict mode
- Enables React's development checks and warnings

### Main Component ([src/App.tsx](src/App.tsx))
The `App` component implements:
- **State Management**: Uses `useState` to manage the activities list
- **API Integration**: Fetches activities on component mount via `axios.get()`
- **API Endpoint**: `https://localhost:4000/api/v1/activities`
- **UI Rendering**: Displays activities using Material-UI Typography and List components
- **Error Handling**: Basic structure for cleanup in useEffect

### Build Configuration ([vite.config.ts](vite.config.ts))
- **Dev Server**: Configured to run on port 3000 with `strictPort: true`
- **React Plugin**: Enables React JSX transformation with Oxc
- **React Compiler**: Integrated for automatic component memoization and optimization
- **Babel Plugin**: Custom babel compilation for advanced features
- **HTTPS**: Auto-generated certificates for local HTTPS development

## Development Notes

### React Compiler
The project includes the React Compiler (via `babel-plugin-react-compiler`), which provides automatic optimization of React components. This may impact development and build performance but provides production benefits. See [React Compiler documentation](https://react.dev/learn/react-compiler) for details.

### HTTPS Development
The development server uses `vite-plugin-mkcert` to automatically generate and use HTTPS certificates. This allows testing of HTTPS APIs during development.

### Code Quality
- **TypeScript**: Strict type checking enabled in both `tsconfig.app.json` and `tsconfig.node.json`
- **ESLint**: Configured with React-specific rules and TypeScript support
- **React Hooks**: ESLint plugin for React Hooks best practices is enabled

## API Integration

The application fetches activities from a backend API endpoint:

**Endpoint**: `GET https://localhost:4000/api/v1/activities`

**Response Format**: Array of `Activity` objects

**Usage in App.tsx**:
```typescript
axios
  .get<Activity[]>("https://localhost:4000/api/v1/activities")
  .then((response) => setActivities(response.data));
```

## Scripts Summary

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with HMR on https://localhost:3000 |
| `npm run build` | Build production-ready application |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |

## Next Steps & Future Enhancements

Potential areas for future development:
- [ ] Add activity detail view and modal
- [ ] Implement activity creation/editing forms
- [ ] Add filtering and search functionality
- [ ] Implement pagination for large activity lists
- [ ] Add activity deletion capability
- [ ] Integrate state management library (Redux, Zustand, or Context API)
- [ ] Implement error handling and loading states
- [ ] Add activity location map visualization
- [ ] Implement user authentication
- [ ] Add responsive mobile layout optimizations

## Dependencies Overview

| Package | Version | Purpose |
|---------|---------|---------|
| react | 19.2.8 | React framework |
| react-dom | 19.2.8 | React DOM rendering |
| @mui/material | 9.3.1 | UI component library |
| @mui/icons-material | 9.3.1 | Material Design icons |
| axios | 1.19.0 | HTTP client |
| typescript | 6.0.2 | Type checking |
| vite | 8.2.0 | Build tool |

## License

This project is part of the Reactivities application suite.

## Support

For issues or questions about this frontend client, refer to the main Reactivities project documentation.
