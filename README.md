# MidWater.ai

Catch intelligence for pelagic trawlers. Marketing lander + Node/Firebase backend for demo requests.

## Business Plan & Product Definition

The business plan and product definition is in **[PLAN.md](PLAN.md)**. It focuses on working out **what MidWater actually is and what it offers** before any sales thinking.

**Summary (updated 18 Dec 2026 with Charlie's decisions):**
- **Version 1 in plain English:** a small listen-only recorder box on the bridge, plus a bridge tablet. From day one the recorder captures haul data **automatically** from the boat's existing winch, autotrawl and sensor systems, not by manual entry. Our own load sensors are added only if a winch system is locked. The skipper sees which net is in use and how hard it is working compared with that net's own history. After each trip the owner gets a report with a "net card" for each net, and the net loft sees a net's history before it comes in for repair.
- **Decided (18 Dec 2026):**
  1. Lead with the **Haul & Net Record**, with **Fuel per Tonne** as the second module.
  2. Wait on Irish incorporation until the business plan is settled and the grant route is picked.
  3. Leave hardware partner equity and IP loose for now, and go to the hardware partner with a concrete product definition first.
  4. Keep grants wide open, parked behind the plan.
  5. A co-founder comes after fisherman validation, not before.
  6. Bring rough screen mockups to early fisherman conversations.
  7. Version 1 attempts automatic capture from the boat's existing systems on day one.
- **Still open:** the starting step (loft-side test first?), how to approach KT Nets and Swan Nets, data principles, and Charlie's weekly hours. See section 14 of PLAN.md.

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
