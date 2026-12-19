# Loadline – Logistics Dashboard
`npm install && npm run dev` · `npm run build` · Demo login: admin@loadline.test / Password123 (mock).
Data lives in `src/services/*` (localStorage now). Replace the bodies of `authService` and `clientService` with Firebase/Supabase; UI stays unchanged.
For SPA hosting, rewrite all routes to /index.html (Firebase: "rewrites").
