# MidWater.ai: Product & Go-to-Market Plan

*Prepared 17 Dec 2026. Tags: **[verify]** marks a fact still to confirm; **[assumption]** marks an estimate. Quota figures were checked on 17 Dec 2026; sources are at the end.*

---

## Executive summary

- **What we install first:** the **MidWater Haul & Net Record**. It is a passive, receive-only logger and bridge tablet that records the whole haul cycle: shooting, towing, hauling, net drum and pumping. It keeps a lifetime load record for each net, and the owner gets a post-trip report within 24 h of landing. In 2027 we do **not** promise failure prediction.
- **Why an owner says yes:** the pilot is free, read-only and installed during a port stay. In return they get a record of everything each net (worth €150–400k) goes through. That record helps decide when a net goes to the loft and which net to shoot in a big sea, and it is evidence for warranty or insurance claims. The case rests on what nets, lost fishing days and fuel cost per haul, so it holds whatever the quota does.
- **Quota context:** the coastal states agreed a 2027 mackerel TAC of **352,938 t**, about double the 2026 advice of 174,357 t. Ireland's 2026 quota was cut hard, and its 2027 share is still being negotiated **[verify]**. More quota means more hauls, more net wear and more fuel burned.
- **Fuel** shows in the report wherever fuel data is already readable. A clear rule (§2.4) decides whether fuel replaces nets as the lead message.
- **Live alerts** (load against what's expected, snags, time to threshold) run silently in shadow mode from spring 2027. They go live no earlier than Oct 2027, and only if they average ≤1 false alarm per trip. Lifetime failure prediction waits until 2028 or later, once there are enough labelled failures.
- **Hardware cost:** the alpha logger is about **€4–7k per boat installed**. A full fit with added sensors is about **€25–55k**. The 2027 plan is passive capture on most boats, adding sensors only where the data is locked.
- **Next 4 weeks:** use the Christmas tie-up for 10+ interviews and 3–5 wheelhouse surveys. Sign 2 design partners and decide on the wedge by **16 Jan 2027**.

> ### Decisions for Charlie before the next call
> 1. **Wedge:** accept "Haul & Net Record" as the first product, with no failure-prediction claims in 2027 and the §2.4 fuel flip rule.
> 2. **Design-partner shortlist:** name 4–5 owners to approach, aiming for 2 signed letters of intent by 16 Jan.
> 3. **Hardware partner terms:** committed days Feb–Sep 2027, day rate or equity, ownership of IP, and who does marine electrical installs.
> 4. **Funding route:** self-fund 2 alpha kits (about €10–15k) now, or apply for grants first (LEO Donegal, Enterprise Ireland, BIM/EMFAF). Grants need the company incorporated.

---

## 1. Market context

- **Fleet:** about 23 Irish RSW pelagic vessels, most of them from Killybegs **[verify]**. Scotland has about 20–25, and Norway, Iceland, Faroes and Denmark about 200–300 between them **[assumption]**. The market is small and high-value and runs on word of mouth, so the first 3 Killybegs boats set the reputation.
- **Quota:** the 2027 TAC was agreed in Oct 2026, but national shares are not settled. In past years the coastal states' combined quotas have exceeded the advice. Expect volatility in both directions.
- **Hauls are few and large:** perhaps 40–100 per boat per season **[assumption, verify]**. Six boats would give about 300–600 hauls a season. That favours physics-based models with ML corrections over data-hungry ML.

---

## 2. The wedge: Haul & Net Record

### 2.1 Data platform vs customer value
| | What it is | Who sees it |
|---|---|---|
| **Data platform** (internal) | The edge box records *everything* readable: per-warp tension, warp length, winch speed and pressure, net drum and pump status, net and catch sensors, door spread, navigation, engine and fuel, motion, RSW temperatures. It keeps the raw data so it can be re-decoded later. | Internal only. It is the base for later modules and for labelled data. |
| **Customer value** (sold in 2027) | Bridge view, one-tap event logging, post-trip report, per-net record, and fuel per haul where readable | Skipper and owner/office |

### 2.2 What "tension" means here
- **It is measured at the winch.** On a pelagic trawler, warp tension comes from the autotrawl or winch control (Scantrol, Naust, Rapp, etc.). It is taken from load cells or measuring sheaves, winch hydraulic pressure, or electric drive torque, depending on the system. Where it isn't readable, we fit our own load pins in the towing blocks (§5.2).
- **We show it per warp (port and starboard)** as well as the total. A difference between the two warps is an early sign of a snag, a turn, or a door problem.
- **Warp tension is not net load.** It includes the drag of the doors, warps and net, plus the weight of the catch. The net's share is *estimated* by subtracting a modelled drag baseline for the doors and warps. Reports label it as an estimate.
- **The record covers the whole haul cycle**, because a lot of net damage happens outside the tow **[verify in interviews]**: during haul-back over the stern and onto the net drum, and with the codend alongside in a swell while pumping.
  - Each haul is split into **shoot / tow / haul-back / drum / pumping** phases, using warp length, winch speed, and drum and pump signals where readable.
  - Loads during pumping and on the drum are often *not* visible in warp tension. There we log net drum hydraulic pressure where readable, rely on one-tap events, and fit a load shackle on the codend lifting gear only on full-fit boats.

### 2.3 Where a net's "limit" comes from
Pelagic nets rarely carry one rated safe working load (SWL) the way lifting gear does. Each net in the ledger gets a **limit and a label showing where the limit came from**, in this order of preference:
1. **Net maker or loft specification:** design towing load or main-rope rating, converted with the loft into an equivalent per-warp tension.
2. **Loft calculation:** breaking loads of the main ropes, riblines, codend and lifting strops, with an agreed safety factor (e.g. 3–5×) **[assumption; loft to set]**.
3. **Owner or skipper limit:** a working limit from experience (e.g. "we don't go over N tonnes a warp").
4. **No known limit:** compare against **the net's own history** instead. Show the haul's load percentile against this net's previous hauls, the number of hauls above its 95th percentile, and the highest load it has ever taken. Reports then say "high for this net" instead of "% of SWL".

Every report states where each net's limit came from (maker / loft / skipper / history). We never imply a certified rating we don't have.

### 2.4 Day one, and the flip rule
- **Installed:** a fanless PC with isolated receive-only interfaces, a 4G router and a rugged bridge tablet, fitted in 1–1.5 days during a port stay. Nothing on the boat's own systems changes.
- **The skipper sees:**
  - a one-tap "net in use" selector
  - live per-warp and total tension, warp length, speed through the water and catch-sensor status on one screen
  - this haul's load plotted over the normal range of the net's earlier hauls
  - event buttons (Snag / Net damage / Codend burst or overload / Gear issue / Good haul), plus a voice note
  - **no alarms in spring 2027**
- **The owner receives (within 24 h of landing):**
  - a trip summary, broken down by haul and by phase
  - per-net ledger: lifetime hauls, load-hours, hauls above the limit or above the net's own 95th percentile, snags and repairs
  - fuel per haul, per tonne and per nautical mile, where readable
  - flags such as "Net B: 3 hauls above its normal range this trip; consider a loft check"

**Flip rule.** Decide on 16 Jan 2027, based on ≥8 interviews and ≥3 surveys:
- **Keep net as the lead** if *any one* of these holds:
  - ≥50% of boats report ≥2 net or codend damage events per season needing the loft
  - ≥3 boats report a single loss over €100k (including lost days) in the last 3 seasons
  - a loft confirms ≥€40k per boat per year in repairs and replacements **[threshold is an assumption]**
- **Flip to fuel as the lead** only if *all* of these hold:
  - the median is under 1 damage event per boat per season, and no boat names a loss over €50k in 3 seasons
  - ≥5 owners rank fuel in their top 2 cost problems
  - fuel rate is readable on both design-partner boats, or the owner will co-fund flow meters
- **Otherwise:** lead with nets and put fuel alongside it as a joint headline.

The box and the data platform are the same either way.

### 2.5 What the ledger changes, and what would kill it
| Decision | Today **[assumption]** | With the ledger |
|---|---|---|
| When a net goes to the loft | By eye, after a bad haul, or at a fixed point in the season | Load-hours and high-load counts trigger an inspection before failure, and point the loft at the sections to check |
| Which net to shoot on a big mark or in bad weather | Skipper's memory | Net with the lowest recent load history or the freshest repair |
| Rotating nets | Informal | Wear spread evenly, so the asset lasts longer |
| Warranty or insurance claims | Little evidence | Time-stamped loads, snag positions and events |
| Resale, relief skippers | No history passes on with the net | A documented record goes with it |
| Net design | Anecdote | Real load data for the net maker, which is a reason for lofts to partner with us |

- **Confirms it:**
  - owners or lofts can put a figure on repair spend
  - the loft agrees to share job cards
  - at least one real decision changes during the pilot
  - reports are opened after ≥80% of trips over 8 weeks
- **Kills it:**
  - repair spend under about €20k per boat per year
  - nobody opens the reports after 4–6 weeks
  - the loft won't share records

If it dies, the same recorder becomes the base for fuel or RSW instead.

---

## 3. Roadmap

| # | Product | Phase | Notes |
|---|---|---|---|
| 1 | **Haul & Net Record** | **v1: spring 2027 alpha** | The wedge; no ML required |
| 2 | **Live load awareness**: load against expected, snag flag, catch build-up time to limit | **v1.1**: shadow mode spring–summer 2027; live from Oct 2027 if ≤1 false alarm per trip | The Storm Harvester analogy, done honestly |
| 3 | **Fuel per tonne** and steaming-speed advice | **v1.5: Oct 2027** (or the lead, per §2.4) | Data is shown from day one where readable |
| 4 | **RSW quality record** | v2: 2028 | Only if processors pay differently by grade |
| 5 | **Net wear and failure prediction** | v2–v3: 2028+ | Gated by the label numbers in §6 |
| 6 | Catch volume estimate | Part of #2 | Combines existing catch-sensor and tension data; no new hardware |
| 7 | Fleet benchmarking | 2028+, opt-in, possibly via KFO | Commercially sensitive between owners |
| — | Door spread / warp advice | Defer | Scantrol's core territory; we only display the data |
| — | Catch prediction | Skip | Crowded; export haul logs to Catchwise instead |
| — | Engine health, eLogbook, bycatch, standalone weather routing | Skip | Engine makers or regulated vendors already cover these, or there's little demand |

---

## 4. Timeline and capacity

**Resourcing:**
- Charlie: full-time **[confirm]**, the only software developer.
- Hardware partner: part-time.

**Season calendar [verify with skippers]:**
- Christmas tie-up: about 20 Dec – early Jan
- Mackerel: Jan – Feb/Mar
- Blue whiting: Mar – Apr
- Refit: May – Aug
- Mackerel, horse mackerel and herring: Sep/Oct – Dec

| Phase | Dates | Charlie | Hardware partner | Deliverables | Exit criteria |
|---|---|---|---|---|---|
| **0. Discovery & access** | 18 Dec 2026 – 31 Jan 2027 | ~5 wks: interviews; a bench prototype that replays the data captured in surveys | **3–4 days** (3–5 surveys) | Interview notes, a data-access sheet per boat, design-partner offer, grant application | 2 signed partners; wedge decision 16 Jan; alpha kits ordered by 20 Jan |
| **1. Alpha recorder** | Feb – Apr 2027 (install during a Feb/Mar port stay) | ~10 wks: data decoders (3), storage and sync (2), haul phase detection and report (3), bridge app (2) | **4–5 days** (2 installs + support) | Recording on 2 boats; 24 h reports; one-tap logging; models running silently in shadow mode | ≥95% of hauls captured; reports opened; first labelled events |
| **2. Build + refit installs** | May – Sep 2027 | ~20 wks: bridge app v1, net ledger web app, expected-load model, fuel module, remote software updates, backtests | **15–20 days** (3–4 alpha installs, sensor fits on 1–3 locked boats) | 5–6 boats; fully offline bridge app; models checked against spring data | A whole trip works offline; backtests meet targets |
| **3. Pilot season** | Oct 2027 – Mar 2028 | Support and iteration. **Hire or contract a part-time data/embedded engineer by Sep 2027.** | **5–10 days** | Alerts silent for 2–4 weeks, then live; fuel module; weekly reviews | ≤1 false alarm per trip; ≥1 documented early warning that proved right; ≥3 boats commit to pay |
| **4. Convert & expand** | Apr 2028 → | Pricing, case studies, Castletownbere, then Peterhead/Shetland via lofts and OEMs | — | Paid contracts from the 2028 refit | 10–15 vessels |

**Realism check:** Phases 0–1 are tight, because the installs need a port stay that lines up with kit lead times. If spring slips, record from the next available trip or the Aug/Sep trips before the main season.

**If the hardware partner has few days:**
- **Under 10 days in 2027:** passive capture only, at most 3 boats, and only boats where tension is already readable. Drop fuel meters and RSW probes.
- **Under 5 days:** surveys plus 2 installs, with a qualified local marine electrician wiring to the partner's spec.
- **Never cut:** electrical isolation and receive-only wiring.

---

## 5. Architecture and data access

### 5.1 Data flow
```
Bridge/engine sources ──(receive-only, isolated)──► Edge box ──► Bridge tablet (local web app, offline)
  NMEA0183 / N2K / UDP / Modbus-read / J1939             │
                                                         ├─ raw log (append-only) + hourly Parquet
                                                         ├─ SQLite hot window, haul-phase segmentation, models
                                                         └─ store-and-forward sync ──► GCS ──► BigQuery / FastAPI ML
                                                              (Starlink summaries | port 4G/Wi-Fi | USB SSD)
Owner/office web: Next.js (reuse frontend/) + Firebase Auth/Firestore (extend backend/firebase.js pattern)
```
- **Edge:**
  - Debian with containers; balena or Mender for remote updates with rollback
  - Signal K and canboat (open-source marine data tools) to decode NMEA 0183/2000
  - custom decoders for vendor-specific formats, Modbus (read-only) and J1939
  - raw data captured before decoding, so it can be re-decoded later
- **Cloud:**
  - GCS and BigQuery for the recorded data
  - a FastAPI service for ML and reports
  - Firestore for vessels, nets, limits, repairs and labels
  - Next.js dashboard reusing `frontend/`
- **ML tools:** polars, scikit-learn, LightGBM, MLflow.

### 5.2 Vendor access matrix
**Principle:** if a feed already goes to the plotter (Olex, TimeZero, Sodena, MaxSea) or a repeater screen, we can receive it too. We tap it from existing wiring, a spare output, or a mirrored switch port, and never sit inside a control loop.

**Ratings:**
- **G** = readable passively
- **A** = possible, but needs vendor documentation or owner/vendor approval
- **R** = assume locked and use the fallback

All rows are **[verify per vessel and firmware]**.

| Vendor / system | Signals | Likely output paths | Passive? | Fallback if locked (rough cost installed) |
|---|---|---|---|---|
| **Scantrol iSYM / SYM 7** | Per-warp tension, warp length, winch speed, autotrawl state, snag events; Trawl Performance Recorder (TPR) history | Serial or Ethernet feed to plotters; TPR files on the bridge PC **[assumption]**; formal Scantrol interface | **A**: listen to existing outputs only; never open the cabinet or write to its network | Load pins in towing blocks, 2× ≈ €6–16k; pressure transducers on existing gauge test points, 4× ≈ €1.5–3k including I/O |
| **Naust Marine ATW** (electric) | Tension, length, speed, drive load | Closed; possibly a feed to the plotter **[verify]** | **R/A** | Load pins or shackles on the blocks. Don't tap the drives. |
| **Rapp Marine (MacGregor) / Kongsberg winch controls** | Tension, length, speed, hydraulic pressure; net drum pressure | Feeds to plotters; Modbus on some installs **[verify]** | **A**: read-only Modbus only with written approval | Pressure transducers or load pins |
| **MARELEC / AS SCAN** | Tension, length, overload alarms | Own displays; serial on some models **[verify]** | **A** | As above |
| **Scanmar** (ScanBas / SS4) | Door spread, depth, trawl eye, catch sensors, net shape, water temperature | Vendor-specific NMEA over serial or UDP to plotters **[verify]** | **G** | NMEA splitter, mirrored port (€150–400) |
| **Marport** (Scala) | Same set, incl. catch | NMEA/UDP to plotters **[verify]** | **G** | As above |
| **Simrad / Kongsberg** (PX, PI, TV80) | Spread, depth, catch, height | Vendor-specific NMEA, UDP **[verify]** | **G** | As above |
| **Navigation** | Position, heading, speed over ground and through water, wind, depth | NMEA 0183/2000 | **G** | Our own GPS and motion sensor (€1–3k) |
| **Fish pump / net drum controls** | Pump running, drum pressure (to detect the phase) | PLC or panel; sometimes Modbus **[verify]** | **A** | Pressure transducer on the drum circuit; current clamp on the pump motor feed (€0.3–1k) |
| **Main engine alarm/monitoring system** (Wärtsilä, MaK, Bergen, MAN, Cat) | Load %, rpm, **fuel rate**, temperatures | Modbus TCP/RTU gateway; J1939 on auxiliaries; existing fuel monitoring systems | **A**: read-only, with chief engineer sign-off. Medium-speed engines often **don't output a usable fuel rate.** | Coriolis meters on supply and return, ≈ €8–20k per engine. **This modifies the fuel lines, so it needs yard and class sign-off.** An estimate from load and the engine's consumption curve (±5–10%) is good for trends only. |
| **RSW plant** | Tank temperatures | Own controller; sometimes Modbus | **A** | Our own probes, 6–10 tanks ≈ €1.5–4k |

**Wheelhouse survey** (hardware partner, about 2–3 h in port, chief engineer present):
1. Photograph every screen, rear panel and network switch. Note make, model and firmware.
2. Read the plotter's input configuration pages, which list every feed coming in and its port.
3. With permission, record 30–60 min of data traffic: listen-only on a spare RS-422 output, and Wireshark on a spare or mirrored switch port. Winches won't be loaded in port, but the message formats will be visible.
4. Engine room: make and model of the monitoring system, Modbus gateway, flow meters, RSW and pump controllers.
5. Rate every signal G/A/R. Note load-pin mounting points, power, cable runs, and whether there is Starlink or VSAT.
6. Ask about **historic logs** (Olex/TimeZero archives, TPR, receiver logs) and photograph skippers' notebooks with their permission.
7. The owner signs a **request letter to each vendor for interface documentation**.

### 5.3 Connectivity
- **Assume no Starlink by default.** The bridge works **fully offline**. Data syncs in port over 4G or harbour Wi-Fi, which happens automatically when in range, with a **USB SSD swap** as the fallback.
- **Data volumes [assumption]:**
  - raw: about 50–200 MB per day
  - decoded at 1 Hz (one reading per second) for about 200 signals: about 20–50 MB per day compressed
  - a 7–10-day trip: about 0.3–1.5 GB raw, which uploads in under an hour over Killybegs 4G
- **Sent live, only with Starlink (capped at about 100 MB/month):**
  - status check-in (about 1 KB every 10 min)
  - haul summaries (a few KB each)
  - event flags
- **Sent after landing:** raw and full-rate data.
- **Software updates** download in port only.

### 5.4 Hardware bill of materials per boat [assumption]
| Item | Alpha | Full fit (extra) |
|---|---|---|
| Fanless industrial PC, 1 TB SSD, 12/24 V | €0.8–1.5k | |
| Isolated NMEA 0183 ×2–4, NMEA 2000 gateway, CAN/J1939 adapter | €0.5–1k | |
| Industrial switch (mirrored port), 4G router and SIM | €0.4–0.8k | |
| Isolated DC power, UPS, enclosure, cabling | €0.4–0.8k | |
| Rugged bridge tablet or panel PC | €0.4–1.2k | |
| Install, 1–1.5 days (day rate assumed €800–1,000) | €1–1.5k | |
| **Alpha subtotal** | **≈ €4–7k** | |
| Load pins/shackles on towing blocks ×2 | | €6–16k |
| Pressure transducers (winch and drum) + I/O | | €1.5–3k |
| Coriolis fuel meters (main engine) | | €8–20k |
| RSW probes, motion sensor, pump current clamp | | €2.8–8k |
| Extra install and engineering (3–6 days) | | €4–8k |
| **Full fit** | | **≈ €25–55k** |

A sensor is added only when its signal is rated R and the module that needs it has been sold. Fuel meters need owner co-funding or a grant.

---

## 6. Cold start, labels and ML

**Label sources:**
1. **Skipper one-tap**, tagged automatically with the haul phase. At most one automatic prompt per haul ("Snag? Yes / No / Not sure"), and it must take under 3 seconds.
2. **Haul outcomes:** catch per haul from the eLogbook export the owner shares.
3. **Net loft job cards:** date, net ID, sections, meshes, labour hours. Entered through a form or a phone photo. These are the ground truth for net wear.
4. **Insurance claims and invoices:** sparse, but high value.
5. **Historic data:** Olex/TimeZero archives, which may hold years of tracks and trawl sensor data, plus TPR logs, receiver logs, skipper notebooks, eLogbook history and loft invoices. One past season of tension data from one boat would greatly shorten the cold start.

**What can be validated when:**
| Target | Labels needed | When |
|---|---|---|
| Haul phase segmentation (shoot / tow / haul-back / drum / pump) | Skipper corrections, about 50 hauls | Spring 2027 |
| **Expected-load model** (physics baseline + per-net LightGBM correction) | None: every haul checks itself against measured tension | Spring–summer 2027 |
| **Time-to-limit forecast** (Kalman/Bayesian trend on catch build-up) | None: each forecast is checked against the tension later reached | Backtest summer 2027; live Oct 2027 |
| **Snag detection** | About **30–50 labelled snags** | Late 2027, depending on how often snags happen |
| **Net fatigue ledger** (load-cycle counting + accumulated damage) | **≥20–30 loft inspection records** | 2028 |
| **Failure prediction claims** | **≥50–100 labelled damage events of the relevant type**, with lead time, across **≥8–10 boats** | 2028–2030 at the earliest; may never be reached for catastrophic failures |

**Validation rules:**
- Hold out data by time period and by vessel (train on the other boats, test on the one left out).
- Backtest by replaying raw logs.
- **≤1 false alarm per trip** in silent shadow mode before anything goes live.
- Weekly review with skippers.
- In public, claim **records and load awareness**, not failure prediction, until the last row of the table is met.

---

## 7. Positioning

**Pitch:** *"The independent haul and net record for your boat. It works with whatever winch and sensors you have, the data stays yours, and it turns every haul into net life, haul safety and fuel per tonne."*

| Player | Stance | Notes |
|---|---|---|
| **Scantrol** | Complement; seek a data partnership | The biggest risk: TPR and Skipper Assistant already record data, so recording alone is not a moat. Our edge is a lifetime record per net that follows it to the loft, data combined across vendors (engine, fuel, RSW, loft), and the owner controlling the data. |
| **Naust Marine** | Read passively, or use our own sensors | Closed system |
| **Trawl Motion** | Watch | Nearest in direction, but moving towards control; we stay advisory and multi-vendor |
| **MARELEC, AS SCAN** | Data sources | Limited overlap in pelagic |
| **Scanmar, Marport, Simrad, Rapp/MacGregor** | Partners | We make their data useful after it has been shown on screen |
| **Olex / TimeZero** | Data source, possible partner | They log data but don't track nets or produce owner reports |
| **Catchwise, GreenFish, Ocean Advisor** | Integrate | CSV export of haul logs |
| **Net lofts** (Swan Net Gundry and others **[verify]**) | **Primary channel and label partner** | They get load data and net limits; we get ground truth and credibility |

---

## 8. Commercial model

- **Design-partner offer (2 boats, 2027):**
  - **They get:** free alpha hardware and install, free software until 31 Mar 2028, input on the roadmap, and founding pricing (e.g. 50% off list for 2 years, price locked).
  - **They give:**
    - a data agreement: the owner owns the data, and MidWater is licensed to use it pseudonymised for models and the product, with no sharing between boats without consent and full export on request
    - port access for the install and about 4 check visits
    - skipper one-tap logging
    - a monthly 30-minute review
    - loft records
    - anonymised case-study rights
  - **Conversion clause:** the success criteria are agreed up front (§2.5 and the §4 exit criteria). If they are met, the boat moves to a paid annual contract from the 2028 refit.
- **Boats 3–6 (from summer 2027):** hardware at cost (about €5k). We help owners apply for BIM/EMFAF equipment co-funding **[verify current rates]**. Software is discounted.
- **Price hypothesis:**
  - €750–1,500 per vessel per month (€9–18k a year)
  - hardware at cost plus a margin
  - sensor packages and the fuel module priced separately
  - one avoided net damage event, or a 1–2% fuel saving, covers several years
- **Who pays and when:** the owner pays and the skipper decides whether it gets used. Spending is decided at season end and during refit planning (about Mar–Jun), and installs happen May–Sep. So conversion talks run Mar–Apr 2028, with billing from the refit. A design partner may convert in Sep 2027 on the strength of the alpha.

---

## 9. Liability, insurance and class

- **Advisory only, enforced in hardware:**
  - receive-only wiring
  - mirrored ports or a separate network interface with no route into the vessel's control networks
  - no Modbus writes
  - no outputs to any winch, engine or alarm system
- **Terms:**
  - decision support only; the skipper keeps command
  - no warranty that events will be detected
  - liability capped at 12 months' fees
  - an on-screen disclaimer
  - the owner controls the data, including alert logs that could be requested in a dispute
- **Class and insurer:**
  - A passive, non-essential monitoring system generally needs no class approval **[verify per class society]**.
  - Fuel-line, hydraulic or switchboard work is a modification and needs yard work and possibly a surveyor's sign-off.
  - The owner tells their hull & machinery insurer in writing via their broker before installation.
  - IACS UR E26/E27 (class cyber-security rules) may not apply to fishing vessels **[verify]**; follow them in spirit anyway.
- **Vendor warranties:** never open vendor cabinets; use only existing outputs; get written OK before any Ethernet or Modbus tap.
- **MidWater's own cover:** professional indemnity and product liability insurance before the first install. Marine electrical work is done only by qualified installers.

---

## 10. Risks (ranked)

1. **Locked data.** *Mitigation:* survey and rate first, choose design partners whose data is readable, fit our own sensors where needed.
2. **Little demand for the ledger.** *Mitigation:* the §2.5 kill criteria and the §2.4 fuel flip.
3. **Capacity.** Charlie is alone and the hardware partner has limited days. *Mitigation:* the §4 cut lines, a hire by Sep 2027, grants.
4. **Scantrol or plotter vendors ship logging that's "good enough".** *Mitigation:* loft partnership, per-net records across vendors, move fast in Killybegs.
5. **Too few failures to train on.** *Mitigation:* the promise stays records and load awareness.
6. **Liability** for a missed or ignored alert. *Mitigation:* §9.
7. **Small market and quota swings.** *Mitigation:* the case rests on cost per haul; expansion through lofts and OEMs.

---

## 11. Prioritised open questions

### For Charlie (top 5)
| # | Question | Why it matters | Decision it changes |
|---|---|---|---|
| 1 | Hardware partner: committed days Feb–Sep 2027, terms (day rate or equity, IP), and who does marine electrical work? | It is the binding constraint on installs | How many boats; passive-only or full fit |
| 2 | Full-time through Oct 2027? Can you fund about €10–15k for alpha kits plus a hire in Sep 2027? | Sets scope and how urgent grants are | Phase 2–3 scale; grants first or build first |
| 3 | Which 2 owners will sign a letter of intent by 16 Jan, and is tension readable on their boats? | No partner boats means no data | Partner choice; install date |
| 4 | Will a Killybegs net loft share repair records, help set net limits and co-sell? | It supplies the ground truth, the limits (§2.3) and the sales channel | Whether the ledger works; channel strategy |
| 5 | Is the company incorporated, and is IP with the partner agreed? | Needed for Enterprise Ireland, LEO and BIM grants and for investors | Which grants to file in January |

### For skippers and owners (top 8)
| # | Question | Why it matters | Decision it changes |
|---|---|---|---|
| 1 | How many net or codend damage events in the last 3 seasons? In which phase (tow, haul-back, drum, pumping)? Total cost including lost days and claims? | The core test of demand; shows which phases matter | §2.4 lead; which phases to instrument |
| 2 | How do you decide when a net goes to the loft and which net to shoot? Do you know a working limit for each net? | Tests whether the ledger changes a decision, and gives a source for limits | Ledger design; §2.3 limit source |
| 3 | Which winch and autotrawl, net drum, pump and sensor systems are fitted? What feeds the plotter? Is anything recorded (TPR, Olex)? | Data access and historic data | Partner choice; faster cold start |
| 4 | Annual fuel bill? Flow meters fitted? Would you change steaming speed based on fuel per tonne? | Demand for fuel and whether it's readable | §2.4 flip; fuel timing |
| 5 | Who signs off spending, and when? Have you used BIM/EMFAF grants? | Sales timing and funding | Conversion calendar; pricing with grants |
| 6 | What connectivity do you have on board, and is there a data cap? | Sync design | Whether live features are offered |
| 7 | Who may see your data: the loft, your insurer, other boats, nobody? | Data agreement terms | Contract terms; whether benchmarking is possible |
| 8 | What would make you switch it off? What is an avoided net loss worth to you per year? | Trust, UX and price ceiling | False-alarm budget; price |

---

## 12. Next actions (18 Dec 2026 – 16 Jan 2027)

| When | Action | Owner |
|---|---|---|
| 18–20 Dec | Contact 10–12 owners and skippers plus the KFO; book meetings for 27 Dec – 9 Jan | Charlie |
| 18–22 Dec | Draft the interview script (§11), a one-page design-partner offer and data agreement (solicitor review in Jan), and the survey checklist (§5.2) | Charlie |
| By 23 Dec | Agree survey dates and 2027 days and terms with the hardware partner | Charlie, hardware partner |
| 27 Dec – 9 Jan | ≥8 interviews; 3–5 wheelhouse surveys with data capture; collect historic logs | Charlie, hardware partner |
| 5–9 Jan | Meet net loft(s) about repair records, net limits and a partnership | Charlie |
| 5–12 Jan | Build bench decoders from the captured data; send vendor documentation request letters | Charlie |
| By 12 Jan | Get professional indemnity and product liability quotes; check BIM/EMFAF, LEO Donegal and Enterprise Ireland calls **[verify current schemes]** | Charlie |
| **16 Jan** | **Decision point:** apply the §2.4 rule; confirm 2 design partners; fix the alpha hardware list and install window | Charlie |
| 16–31 Jan | Order 2 alpha kits; submit the first grant application by 31 Jan | Charlie |

*Repo note: the "Catch intelligence for pelagic trawlers" messaging in `README.md` and `frontend/` should change to haul, net and fuel after the 16 Jan decision.*

---

**Sources** (quota check, 17 Dec 2026):
- [Norwegian Government: Coastal states agree 2027 mackerel quota](https://www.regjeringen.no/no/aktuelt/kyststatene-enige-om-makrellkvote-for-2027/id3181394/)
- [Scottish Government: Coastal state agreed records 2027, mackerel](https://www.gov.scot/publications/management-of-shared-fish-stocks-coastal-state-agreed-records-2027/pages/mackerel/)
- [Baird Maritime: ICES more than doubles 2027 NE Atlantic mackerel advice](https://www.bairdmaritime.com/fishing/regulation-enforcement/northeast-atlantic-mackerel-advice-2027)
- [SeafoodSource: ICES releases advice for NE Atlantic pelagics](https://www.seafoodsource.com/news/ices-releases-advice-for-northeast-atlantic-pelagics-increasing-quotas-for-mackerel-herring-blue-whiting)
- [The Grocer: Coastal states agree TAC for mackerel (26 Oct 2026)](https://www.thegrocer.co.uk/news/coastal-states-agree-total-agreeable-catch-for-mackerel/725193.article)
- [RTÉ: EU mackerel deal (Mar 2026)](https://rte.ie/news/ireland/2026/0330/1565965-eu-mackerel-deal/)
- [Irish Times: Irish quotas slashed in EU deal (Dec 2025)](https://www.irishtimes.com/ireland/2025/12/13/irish-fishing-industry-warns-of-thousands-of-job-losses-after-quotas-slashed-in-eu-deal)
- [Brussels Morning: Ireland seeks Hague Preferences 2026](https://brusselsmorning.com/ireland-seeks-e47m-hague-preferences-in-brussels-2026/107663/)

*No source found on Ireland's 2027 mackerel share as of 17 Dec 2026. Re-check after the December Council before using quota figures with owners.*