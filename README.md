# Reactivities - Client Application

A React and TypeScript frontend for viewing and managing activities. The app uses Vite, Material UI (MUI), and Axios and is the client for the Reactivities backend.

## Features

- Fetch activities from the Reactivities API
- Browse activities in a dashboard
- View activity details
- Create new activities
- Edit existing activities
- Delete activities through the API
- Select, cancel, and switch between activity views
- Use TanStack Query for server-state caching and mutations
- Responsive MUI layout

> Create, edit, and delete operations are sent to the backend and the activities query is invalidated after successful mutations. Confirm that the backend routes and payload format match the frontend requests.

## Technology Stack

- React 19
- TypeScript
- Vite
- Material UI and Emotion
- MUI Icons
- Axios
- TanStack Query and React Query Devtools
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
│   ├── api/
│   │   └── agent.ts
│   ├── hooks/
│   │   └── useActivities.tsx
│   └── type/
│       ├── index.d.ts
│       └── eventImgaeURl.tsx
└── main.tsx
```

The application entry point is [src/main.tsx](src/main.tsx). It provides the TanStack Query client and renders [src/app/layout/App.tsx](src/app/layout/App.tsx).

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

The Axios client uses `VITE_API_URL` as its base URL. Create a `.env` file in the project root, if one does not already exist:

```env
VITE_API_URL=https://localhost:4000/api/v1
```

The activity hook calls the following relative routes:

```text
GET    /activities
POST   /activities
PUT    /activities/{id} or /activities
DELETE /activities/{id}
```

Confirm the update route used by [src/lib/hooks/useActivities.tsx](src/lib/hooks/useActivities.tsx) matches the backend controller.

The development configuration also enables HTTPS certificates through `vite-plugin-mkcert`. Your browser may require you to trust the generated local certificate.

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and build the application |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |

## Application Flow

- [App.tsx](src/app/layout/App.tsx) owns selected activity and form state and renders the dashboard.
- [NavBar.tsx](src/app/layout/NavBar.tsx) provides navigation and opens the create-activity form.
- [ActivityDashboard.tsx](src/features/Activities/dashboard/ActivityDashboard.tsx) lays out the activity list and the selected detail or form panel.
- [ActivityList.tsx](src/features/Activities/dashboard/ActivityList.tsx) renders one card for each activity.
- [ActivityCard.tsx](src/features/Activities/dashboard/ActivityCard.tsx) provides activity selection and delete actions.
- [ActivityDetails.tsx](src/features/Activities/details/ActivityDetails.tsx) displays the selected activity and edit/cancel actions.
- [ActivityFrom.tsx](src/features/Activities/form/ActivityFrom.tsx) provides the create/edit form.
- [useActivities.tsx](src/lib/hooks/useActivities.tsx) provides activity queries and create/update/delete mutations.
- [agent.ts](src/lib/api/agent.ts) configures Axios with `VITE_API_URL`.

After a successful create, update, or delete mutation, the `["activities"]` query is invalidated so TanStack Query refreshes the activity list.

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
- TanStack Query Devtools are enabled from [src/main.tsx](src/main.tsx).
- Mutation and API error handling should be expanded before production use.

## Future Enhancements

- Align create, update, and delete payloads and routes with the backend API
- Add loading and API error states
- Add mutation success/error notifications
- Add search and category filtering
- Add pagination or virtualized lists
- Improve mobile navigation
- Add authentication and authorization
