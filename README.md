# Frontend (React + Vite)

## Setup

```
npm install
cp .env.example .env      # set VITE_API_URL if the backend isn't on port 4000
npm run dev
```

Open http://localhost:3000 (start the backend first).

`VITE_API_URL` is baked in at build time, so set it before running `npm run build`.

## Production

```
npm run build    # outputs static files to dist/
npm start        # serves dist/ on port 3000
```
