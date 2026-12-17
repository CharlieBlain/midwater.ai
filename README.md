# MidWater.ai

Catch intelligence for pelagic trawlers. Marketing lander + Node/Firebase backend for demo requests.

## Product Plan

The product and go-to-market plan is in **[PLAN.md](PLAN.md)**.

**Executive summary (17 Dec 2026):**
- **First product: the MidWater Haul & Net Record.** A passive, receive-only logger plus a bridge tablet records every haul across the whole cycle (shoot, tow, haul-back, drum, pumping) and keeps a lifetime load record for each net. The skipper gets a live bridge view with one-tap event logging, and the owner gets a per-net report within 24 hours of landing. Net failure prediction is not promised in 2027, because there is no failure data to train it on yet.
- **Next:** live load awareness (load against expected, snag flags, time to limit) runs in shadow mode from spring 2027 and goes live no earlier than Oct 2027, and only if false alarms stay at or below 1 per trip. Fuel per tonne follows in Oct 2027. RSW quality and wear/failure prediction come in 2028 or later.
- **Fuel as an alternative lead:** if skipper interviews show net damage is rare and cheap and fuel data is readable, fuel becomes the lead message instead. The decision point is 16 Jan 2027.
- **Stack:** a fanless edge PC on the boat with isolated NMEA 0183/2000, UDP, Modbus-read and J1939 inputs, decoded with Signal K/canboat. Data is stored locally as raw logs plus Parquet and syncs in port, since the bridge works fully offline. The cloud side is GCS, BigQuery and FastAPI, with a Next.js/Firebase owner dashboard built on this repo. An alpha logger costs about €4–7k per boat.
- **Positioning:** the independent, vendor-neutral haul and net record. It works with any winch and sensor brand, the owner controls the data, and it never controls a winch. It partners with the sensor OEMs and net lofts rather than competing with Scantrol, Naust or Catchwise.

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
