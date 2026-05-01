# FlyDreamAir Web

React + TypeScript front-end for the FlyDreamAir customer & flight booking system.

## Stack

- Vite + React 19 + TypeScript
- React Router v7

## Develop

```
npm install
npm run dev      # dev server on http://localhost:5173
```

The Go backend must be running on `http://localhost:8080` (the dev server proxies `/api/*` to it).

## Layout

```
src/
├── main.tsx              # entry
├── App.tsx               # router shell
├── routes.tsx            # route table
├── pages/                # route-level pages
├── features/             # business modules (auth, home)
├── api/                  # backend client + endpoints
├── styles/               # global styles
└── types/                # shared types
```
