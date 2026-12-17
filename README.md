# MidWater.ai

Catch intelligence for pelagic trawlers. Marketing lander + Node/Firebase backend for demo requests.

## Business Plan & Product Definition

The business plan and product definition is in **[PLAN.md](PLAN.md)**. It focuses on working out **what MidWater actually is and what it offers** before any sales thinking.

**Summary (17 Dec 2026):**
- **Version 1 in plain English:** a small listen-only recorder box on the bridge, plus a bridge tablet. The skipper sees which net is in use and how hard it is working on each warp, compared with that net's own history, and taps buttons to note snags or damage. After each trip the owner gets a report with a "net card" for each net, and the net loft sees a net's history before it comes in for repair.
- **Options compared:** Haul & Net Record, Fuel per Tonne, RSW Catch Quality, and Live Haul Load & Snag Advisory. Catch prediction, engine health and e-logbooks are excluded.
- **Recommendation:** Claude and Midwater both recommend the **Haul & Net Record** first, developed with **KT Nets and Swan Nets**. The two lofts are approached separately and their data is kept apart. The first step is a loft-side test using their repair records, then a recorder on one boat. Fuel per Tonne is the second module on the same box. Live warnings and full failure prediction come later, once there is enough recorded history.
- **Starting position:** Charlie builds part-time. The hardware co-founder is on equity terms, and their firm may supply sensors free. Grants come later. The company is not incorporated yet, and IP is not agreed.
- **Open decisions for Charlie** are listed in section 14 of PLAN.md.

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
