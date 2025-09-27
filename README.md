# Bus Tracker - Frontend (React + Vite + Tailwind + Leaflet)
**What you get:** a ready-to-use frontend project with Login, Register and a Map view centered on Bengaluru (sample moving bus markers). Tailwind CSS is configured. The frontend is ready to attach to any backend (see `src/api.js` for endpoints to wire).

## Quick start
1. Extract the folder.
2. Install dependencies: `npm install`
3. Run dev server: `npm run dev`
4. Open http://localhost:5173

## Notes
- Map uses React-Leaflet + OpenStreetMap tiles (no API key).
- Auth is mocked (client-side). Replace `src/api.js` with your backend endpoints.
- To build: `npm run build`

## Files of interest
- `src/pages/Login.jsx`, `src/pages/Register.jsx`
- `src/pages/Dashboard.jsx` (map + bus tracking)
- `src/api.js` - placeholder axios calls to replace with your backend routes
