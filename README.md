# Collaborative Task Manager (Minimal)

This repository contains a minimal, easy-to-understand implementation of the Collaborative Task Manager (frontend + backend). It is intentionally simple so a fresher can follow and run it locally.

Quick start

1. Backend

```bash
cd Backend
npm install
npm run dev   # or `npm start` to run without nodemon
```

The backend will run on `http://localhost:5000` and expose the API under `/api`.

2. Frontend

```bash
cd Frontend
npm install
npm run dev
```

The frontend uses Vite and Tailwind. It will run on `http://localhost:5173` by default and proxy API calls to `/api`.

Notes

- The code is kept minimal and plain so it's easy to read and extend.
