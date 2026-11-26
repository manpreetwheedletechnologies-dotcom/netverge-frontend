# NetVerge Frontend (React + Vite)

Converted from Next.js 14 (App Router) to a client-side React SPA.

```bash
npm install
cp .env.example .env     # set VITE_API_URL
npm run dev              # http://localhost:3000
npm run build            # outputs dist/
```

- Routing: `react-router-dom` (see `src/App.tsx`). `next/link` -> `src/components/Link.tsx`.
- Data: server-side `get()` calls became client-side `useGets()` (`src/lib/useData.ts`).
- Env: `NEXT_PUBLIC_API_URL` -> `VITE_API_URL`.
- Page titles: `metadata` -> `usePageTitle()`.
- Deploy: any static host; all routes must rewrite to `index.html` (`vercel.json` / `public/_redirects` included; for nginx use `try_files $uri /index.html;`).
- Backend CORS must allow the new frontend origin (previously requests were server-side for public pages).
