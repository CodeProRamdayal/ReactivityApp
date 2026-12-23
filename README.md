# Reactivities - Client Application

A React and TypeScript frontend for viewing and managing activities. The app uses Vite, Material UI (MUI), and Axios and is the client for the Reactivities backend.

## Features

- Fetch activities from the Reactivities API
- Browse activities in a dashboard
- View activity details
- Create new activities
- Edit existing activities
- Delete activities from the in-memory activity list
- Select, cancel, and switch between activity views
- Responsive MUI layout

> Create, edit, and delete operations currently update React state in the frontend. They are not yet persisted through backend API requests.

## Technology Stack

- React 19
- TypeScript
- Vite
- Material UI and Emotion
- MUI Icons
- Axios
- Roboto via `@fontsource/roboto`
- ESLint

## Project Structure

```text
src/
├── app/
│   └── layout/
│       ├── App.tsx
│       ├── NavBar.tsx
│       └── styles.css
├── features/
│   └── Activities/
│       ├── dashboard/
│       │   ├── ActivityDashboard.tsx
│       │   ├── ActivityList.tsx
│       │   └── ActivityCard.tsx
│       ├── details/
│       │   └── ActivityDetails.tsx
│       └── form/
│           └── ActivityFrom.tsx
├── lib/
│   └── type/
│       ├── index.d.ts
│       └── eventImgaeURl.tsx
└── main.tsx
```

The main application flow starts in [src/main.tsx](src/main.tsx), which renders [src/app/layout/App.tsx](src/app/layout/App.tsx).

## Activity Type

The shared `Activity` type is declared in [src/lib/type/index.d.ts](src/lib/type/index.d.ts):

```typescript
type Activity = {
  id: string;
  title: string;
  date: string;
  description: string;
  category: string;
  isCancelled: boolean;
  city: string;
  venue: string;
  latitude: number;
  longitude: number;
};
```

## Prerequisites

- Node.js 18 or newer
- npm
- The Reactivities backend running locally

## Getting Started

Install frontend dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

The frontend is configured to run at `https://localhost:3000`.

## Backend API

The frontend requests activities from:

```text
https://localhost:4000/api/v1/activities
```

Update the Axios endpoint in [src/app/layout/App.tsx](src/app/layout/App.tsx) if the backend URL or API route differs.

The development configuration also enables HTTPS certificates through `vite-plugin-mkcert`. Your browser may require you to trust the generated local certificate.

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and build the application |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |

## Application Flow

- [App.tsx](src/app/layout/App.tsx) loads activities, owns application state, and coordinates selection, form, and delete operations.
- [NavBar.tsx](src/app/layout/NavBar.tsx) provides navigation and opens the create-activity form.
- [ActivityDashboard.tsx](src/features/Activities/dashboard/ActivityDashboard.tsx) lays out the activity list and the selected detail or form panel.
- [ActivityList.tsx](src/features/Activities/dashboard/ActivityList.tsx) renders one card for each activity.
- [ActivityCard.tsx](src/features/Activities/dashboard/ActivityCard.tsx) provides activity summary actions.
- [ActivityDetails.tsx](src/features/Activities/details/ActivityDetails.tsx) displays the selected activity and edit/cancel actions.
- [ActivityFrom.tsx](src/features/Activities/form/ActivityFrom.tsx) provides the create/edit form.

## Build and Preview

Build the application:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Development Notes

- The app is configured with React Compiler support through Vite and Babel.
- Development HTTPS is enabled by `vite-plugin-mkcert`.
- The details view currently uses a shared event image from [src/lib/type/eventImgaeURl.tsx](src/lib/type/eventImgaeURl.tsx).
- Create, edit, delete, loading, and error handling should be integrated with backend endpoints for persistence.

## Future Enhancements

- Persist create, update, and delete operations through the API
- Add loading and API error states
- Add search and category filtering
- Add pagination or virtualized lists
- Improve mobile navigation
- Add authentication and authorization
