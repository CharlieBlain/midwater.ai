const admin = require("firebase-admin");
const fs = require("fs");
const path = require("path");

let firestore = null;
let mode = "local-fallback";

function init() {
  const credPath = process.env.GOOGLE_APPLICATION_CREDENTIALS;
  const inlineCred = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;

  try {
    if (admin.apps.length) {
      firestore = admin.firestore();
      mode = "firebase";
      return;
    }
    if (inlineCred) {
      const parsed = JSON.parse(inlineCred);
      admin.initializeApp({ credential: admin.credential.cert(parsed) });
      firestore = admin.firestore();
      mode = "firebase";
      return;
    }
    if (credPath && fs.existsSync(credPath)) {
      admin.initializeApp({ credential: admin.credential.applicationDefault() });
      firestore = admin.firestore();
      mode = "firebase";
      return;
    }
  } catch (err) {
    console.warn("[firebase] init failed, falling back to local file:", err.message);
  }
  console.warn("[firebase] no credentials found — using ./data/demo-requests.json fallback. Set FIREBASE_SERVICE_ACCOUNT_JSON or GOOGLE_APPLICATION_CREDENTIALS to use Firestore.");
}

async function saveDemoRequest(payload) {
  if (firestore) {
    const ref = await firestore.collection("demoRequests").add({
      ...payload,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    return { id: ref.id, store: "firestore" };
  }
  const dir = path.join(__dirname, "data");
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, "demo-requests.json");
  let arr = [];
  if (fs.existsSync(file)) {
    try { arr = JSON.parse(fs.readFileSync(file, "utf8")); } catch { arr = []; }
  }
  const id = `local_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  arr.push({ id, ...payload, createdAt: new Date().toISOString() });
  fs.writeFileSync(file, JSON.stringify(arr, null, 2));
  return { id, store: "local" };
}

function getMode() {
  return mode;
}

init();

module.exports = { saveDemoRequest, getMode };
