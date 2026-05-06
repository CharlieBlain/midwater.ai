# MidWater.ai

Catch intelligence for pelagic trawlers. Marketing lander + Node/Firebase backend for demo requests.

## Stack
- **Frontend**: Next.js 14 (App Router, TypeScript) — `frontend/`
- **Backend**: Node.js + Express + Firebase Admin (Firestore) — `backend/`
- **DB**: Firestore (with local-file fallback when no credentials are set)

## Run in dev

```bash
# 1. Install
cd frontend && npm install
cd ../backend && npm install

# 2. Run backend (port 4000)
cd backend && npm run dev

# 3. Run frontend (port 3000)
cd frontend && npm run dev
```

Open http://localhost:3000

## Firebase
The backend works without Firebase credentials in dev (writes to `backend/data/demo-requests.json`). To use Firestore:
1. Create a Firebase project, generate a service-account key.
2. Copy `backend/.env.example` to `backend/.env`.
3. Set `FIREBASE_SERVICE_ACCOUNT_JSON` to the inline JSON, or set `GOOGLE_APPLICATION_CREDENTIALS` to its file path.
4. Restart backend; `/health` will report `"store": "firebase"`.
