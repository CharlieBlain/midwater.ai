# MidWater.ai: Business Plan & Product Definition

*Prepared 17 Dec 2026 for Charlie Blain. This document is meant to settle **what MidWater actually is and what it offers**, before any sales thinking.*
*Tags: **[verify]** = a fact to confirm. **[assumption]** = our estimate.*

---

## 1. Summary

> ### What version 1 is, in plain English
> - **On the boat:** a small recorder box wired into the bridge. It only listens to data the boat already produces, and our own load sensors are added where needed. A tablet sits on the bridge.
> - **The skipper sees:** which net is in use, and how hard it's working on each warp compared with that net's own history. There are one-tap buttons to note a snag, damage or a burst codend.
> - **The owner gets:** a report after each trip with every haul, plus a "net card" per net: lifetime hauls, hard hauls, snags and repairs.
> - **The net loft sees:** a net's history before it comes in for repair, and records the repair back into that history.

- **What MidWater is:** software and sensors for pelagic trawlers, built in Killybegs. The recorder turns what the boat already measures into a record that the skipper, owner and net loft can use.
- **What we're deciding:** which product comes first. Four realistic options are described in §4 and compared in §5:
  - Haul & Net Record
  - Fuel per Tonne
  - RSW Catch Quality
  - Live Haul Load & Snag Advisory
- **Recommendation:** both Claude (§7) and Midwater (§8) recommend the **Haul & Net Record** first, developed with **KT Nets and Swan Nets**, separately because they compete. Fuel per Tonne is the second module on the same box. Live warnings come once there's enough history to trust them.
- **Starting position:**
  - Charlie builds part-time.
  - The hardware co-founder is on equity terms, and their firm may supply sensors free; their available time is unknown.
  - Both lofts are willing to help, and fishermen are willing to try something once it's clear.
  - Grants come later.
  - The company is not incorporated, and IP is not agreed.

---

## 2. Business overview and starting position

### 2.1 The opportunity
- **Who it's for:** owners and skippers of large pelagic trawlers fishing mackerel, herring, blue whiting and horse mackerel. Ireland has about 23 refrigerated-seawater (RSW) pelagic vessels, mostly from Killybegs **[verify]**. Natural next markets are Castletownbere, Peterhead and Shetland, then Norway, Iceland and the Faroes: perhaps 200–300 boats in all **[assumption]**. Few customers, but each one is high-value.
- **The core problem:** trawlers carry many sensors (winch tension, net sensors, engine, tank temperatures). Most readings appear on a screen and are lost, or stay locked inside one maker's system. Nobody builds a history of each net, each haul or each litre of fuel.
- **Why it matters financially [assumption, verify with owners and lofts]:**
  - A pelagic net costs €150–400k.
  - A damaged net or codend can cost a trip in peak season.
  - Fuel is 30–50% of running costs, likely €1.5–3M a year on a large RSW boat.
- **Quota context:** in Oct 2026 the coastal states agreed a 2027 NE Atlantic mackerel TAC of **352,938 t**, about double the 2026 advice of 174,357 t. Ireland's 2026 quota was cut hard, and **Ireland's 2027 share is still to be confirmed [verify]**. No product here depends on the quota level. More quota means more hauls, more net wear and more fuel. Less quota means each tonne must earn more.

### 2.2 What we have
| Asset | Status | What it means |
|---|---|---|
| **Charlie**: software, AI, local trust | Part-time, but can build a lot | The product should be mostly software and produce results after the fact rather than as a live safety system, with minimal boat installation |
| **Hardware co-founder** (sensor and automation firm; Navy and F1 work) | Equity terms; **sensors may be free**; time unknown | Our own sensors become a normal option rather than an expensive fallback. **Their time, not sensor cost, is the constraint on boat work.** |
| **KT Nets and Swan Nets** (Killybegs net lofts) | Willing to help; **they compete with each other** | Our most unusual advantage: they hold repair history, know net limits, and are trusted by skippers. Each must be approached separately, and their data kept apart. |
| **Killybegs fishermen** | Willing to try once the offer is clear | Access isn't the problem. Being clear about the product is. |
| **Grant contacts** | Later | Grants need a defined product, a company and agreed IP (§10) |

### 2.3 What we don't have yet
- A defined product (this document).
- An incorporated company, and a founders' agreement covering equity, IP, data and sensor supply.
- A known time commitment from the hardware co-founder.
- Funding.

---

## 3. How any MidWater product works (the shared foundation)

### 3.1 What goes on the boat
- **A recorder box:** a rugged, fanless computer about the size of a hardback book, wired into the bridge.
- **It only listens.** It copies what the boat's equipment already sends to the plotter and screens: winch tension and warp length, net sensors (Scanmar, Marport, Simrad), GPS and speed, engine data, tank temperatures.
- **It never sends commands** to a winch, engine or anything else. This keeps it safe, avoids voiding manufacturers' warranties, and keeps liability simple.
- **A bridge tablet or screen.**
- **Our own sensors where useful:** load pins in the towing blocks (tension), fuel flow meters, tank probes. **If the co-founder's firm supplies these free, they become a normal choice rather than a costly last resort.** Two things are still not free: the co-founder's time to fit them, and approval for any work on fuel lines or towing gear.

### 3.2 Getting the data out of existing equipment
Working assumptions, to be checked boat by boat **[verify]**:

| Equipment | What we want | How easy | If locked |
|---|---|---|---|
| Net sensors (Scanmar, Marport, Simrad) | Door spread, depth, catch sensors | **Usually easy:** already sent to the plotter | Splitter on existing cable |
| GPS, speed, heading, wind | Position, speed | **Easy:** standard marine data (NMEA) | Our own GPS |
| Scantrol autotrawl | Tension per warp, warp length, winch speed | **Possible:** often shared with the plotter | **Our own load pins** |
| Naust Marine autotrawl | Same | **Probably locked** | **Our own load pins** |
| Rapp / Kongsberg / MARELEC winches | Same | **Varies** | Load pins or pressure sensors |
| Main engine | Load, rpm, **fuel use** | **Often hard:** big engines frequently don't report fuel accurately | Flow meters (fuel-line work, which may need yard or class approval) |
| RSW tanks | Temperatures | **Varies** | Our own probes (simple) |

**What "tension" means:** the pull on each warp, measured at the winch or by our load pins. It includes the doors, warps, net and catch. We show port, starboard and total. The **net's own share is estimated**, and screens and reports say so.

**Boat visit first.** The hardware co-founder spends 2–3 hours in the wheelhouse and engine room while the boat is in port. They photograph screens and wiring, check what reaches the plotter, record a short data sample, and mark each signal readable, possibly readable, or locked.

### 3.3 Working with little or no internet at sea
- **Assume no reliable internet.** Everything on the bridge works offline.
- Data uploads over 4G or harbour Wi-Fi in port. A 7–10-day trip is roughly 0.3–1.5 GB, under an hour on Killybegs 4G **[assumption]**. A USB drive swap is the fallback.
- With Starlink, small summaries can also be sent at sea.

### 3.4 Who builds what
| Hardware co-founder | Charlie (software and AI) |
|---|---|
| Boat surveys; list of readable signals | Recorder software: reading and decoding data, storage, offline operation |
| Box, interfaces, our own sensors (possibly free), installation | Bridge screen, owner reports, loft view |
| Electrical safety, listen-only wiring | Cloud storage and dashboards (extend the existing Next.js site and Firebase backend) |
| Equipment specification and cost (including the €10–15k alpha budget) | Models: learning "normal", spotting unusual loads, later prediction |

### 3.5 Why prediction has to come later
- To warn before a net fails, a model must learn from many past failures. Nobody has recorded that data yet. A Japanese study also found no simple "danger threshold" in trawl tension.
- **So prediction has to be grown, not bought.** History comes from:
  - **skipper one-tap notes**
  - **loft repair records** (KT Nets, Swan Nets)
  - **existing records**: plotter archives (Olex and TimeZero often keep years), Scantrol Trawl Performance Recorder logs, skippers' notebooks, repair invoices, insurance claims
- **Rough rule:** credible damage prediction needs **about 50–100 recorded damage events across 8–10 boats**, likely 2–3 seasons away. Sooner tests: snag detection needs about 30–50 recorded snags, and "is this load normal for this net?" can be checked on every haul.

---

## 4. The product options in detail

### 4.1 Haul & Net Record (the "Net Black Box" and lifecycle ledger)

**In one sentence:** every net gets a life history of every haul, how hard it was loaded, every snag and every repair. The skipper, the owner and the net's loft see the same record.

**The problem it fixes:** today a net's history lives in the skipper's head and the loft's job book **[assumption, verify]**. Nobody can easily answer basic questions:
- How many hard hauls has Net B done since its last repair?
- Which net should go out on a big mark in a rising sea?
- Was that tear caused by overload, or by wear?

**What goes on the boat:** the recorder and a bridge tablet. Tension is read from the winch system where it is shared. Otherwise we fit **our own load pins in the towing blocks**, which is a normal option if the co-founder's firm supplies them free. That makes this product much less dependent on Scantrol or Naust. Fitting still takes install time, and pins must be correctly rated for the towing gear **[verify]**.

**How a net is identified over its life:**
- **The loft assigns the net ID** when it supplies a net, or when an existing net first comes in for repair. A durable tag (a labelled plate or RFID tag on the headline) is fixed to the net **[assumption: lofts to advise on tagging]**.
- **A net is recorded as sections:** wings, belly, extension, codend. Codends are often swapped between nets and panels get replaced, so each section keeps its own history, and the net card adds them up. The skipper selects net *and* codend at shooting.
- **Rebuilds:** the loft decides whether a major rebuild is a big repair on the same net, or a new net ID linked to its "parent".
- **Sales:** the owner owns the history and chooses whether to pass it on to the buyer.

**What people see:**
- **Skipper (bridge tablet), simple by design:**
  - *"Net in use: Net B (Swan Nets 1,600 m pelagic) + Codend 2. Haul 47 on this net."* The net is selected with one tap at shooting.
  - Large bars: *Port 18.2 t | Stbd 17.9 t*, plus warp length and towing speed.
  - A line showing this haul's load over a shaded band for **this net's normal range**.
  - Buttons: **Snag · Net damage · Codend burst/overloaded · Gear issue · Good haul**, plus a voice note.
  - **No alarms in version 1.**
- **Owner (trip report, within a day of landing):**
  - *"Trip 14: 5 hauls, 1,840 t."*
  - A haul table with peak load per warp, time in each phase (shooting, towing, hauling back, net drum, pumping) and events.
  - A **net card** per net, e.g. *"Net B: 47 hauls lifetime, 12 since last repair, 3 hauls above its normal range this trip, 1 snag (12 Feb 03:14, position…). Suggest a loft check before next trip."*
- **Net loft (each loft's own separate view):**
  - The nets that owners have chosen to share with that loft, each with a status: *OK / Check soon / Check before next trip*.
  - A net's history before it arrives: hard hauls, snags, and which haul phase they happened in.
  - A short repair form or job-card photo, which feeds back into the net's record.

**The net's working limit:** most pelagic nets don't carry one official rating. Each net gets a limit from the best source available:
1. the loft's or maker's design figures
2. a loft calculation from rope and mesh strengths with a safety margin
3. the skipper's own working limit
4. **the net's own history** ("high for this net")

Reports always show which source was used.

**Two competing lofts:** KT Nets and Swan Nets compete.
- Each loft only sees nets the owner has shared with it.
- No loft can see the other's data, customers or repair records.
- If a net moves from one loft to the other, the owner decides whether its history goes too.

**Why it matters financially:**
- It extends the life of a €150–400k asset and catches damage early.
- It helps avoid lost fishing days.
- It gives evidence for warranty and insurance claims, and a documented history if the net is resold.
- **Unknown:** what owners actually spend on nets each year. The lofts can tell us.

**How hard is it to build part-time:** **medium.** It is mostly software, and version 1 reports after the haul. The hard part is reliable tension on each boat, which free load pins make easier.

**What blocks it:**
- Unproven demand.
- Skippers must select the net and codend consistently.
- Co-founder install time.
- Agreeing net tagging with the lofts.

**Competitors:**
- Scantrol records hauls and detects snags.
- Plotters log history.
- **Nobody keeps a lifetime record per net that works across all equipment makers and includes loft repairs.**

---

### 4.2 Fuel per Tonne and tow efficiency

**In one sentence:** shows how much fuel each haul, trip and tonne costs, and where fuel is wasted.

**The problem it fixes:** owners know the fuel bill but not where the fuel goes. Skippers rarely see what an extra knot of steaming costs.

**What goes on the boat:** the same recorder, plus fuel data from the engine system if it's accurate, or from **flow meters on the fuel lines**.
- **Free meters from the co-founder's firm remove the equipment cost.**
- They don't remove the yard work, possible class approval or co-founder time needed to fit them.
- Boats that already have meters, or whose engines report fuel accurately, need none of this.

**What people see:**
- **Skipper:**
  - *"Now: 1,950 L/h at 12.6 kn."*
  - A chart of fuel against speed for this boat.
  - An illustrative example: *"Steaming home at 12.5 instead of 14.5 kn: about 4 h longer, about 6,000 L saved."*
- **Owner:**
  - *"Trip 14: 38,400 L; 21 L per tonne; steaming 62%, towing 30%, pumping/other 8%."*
  - Trend against past trips and last season.

**Why it matters financially:** it's the clearest money story. 3–5% of a €1.5–3M fuel bill is €45–150k a year **[assumption]**.

**How hard is it to build part-time:** the software is **easy to medium**. Accurate fuel data is the hard part.

**What blocks it:**
- Fuel data quality.
- Yard and class approval for meters.
- Savings depend on skippers changing speed.

**Competitors:** a crowded general field of engine makers and fuel-monitoring suppliers **[verify]**. Hard to defend alone, strong as a second module. **Very good grant fit** (energy efficiency).

---

### 4.3 RSW tank catch quality monitoring

**In one sentence:** tracks each tank's temperature from loading to landing, and gives a quality record at the factory.

**The problem it fixes:** price depends on quality, which drops if fish aren't chilled fast enough. There is no simple proof of how the catch was kept.

**What goes on the boat:** tank probes or readings from the RSW controller, plus the recorder. **Free probes make this very cheap to add.**

**What people see:**
- **Skipper/engineer:** a tile per tank, e.g. *"Tank 3: −0.8 °C, 31 h since loading, OK"*, with an amber warning if cooling is slow.
- **Owner/factory:** a one-page landing record per tank: time loaded, temperature curve, hours to landing.

**Why it matters financially:** only if **factories pay more, or reject less, for documented quality**. Unknown **[verify with Killybegs processors]**.

**How hard is it to build part-time:** **easy.**

**What blocks it:**
- Unproven price premium.
- RSW systems already show temperatures.
- The benefit may go to the factory rather than the boat.

**Competitors:** RSW makers' own displays. Easy to copy.

---

### 4.4 Live Haul Load & Snag Advisory (and why failure prediction comes later)

**In one sentence:** during the haul, it warns when load is unusual for this net in these conditions, when a snag looks likely, or when catch is building toward the net's limit.

**What goes on the boat:** the same as the Net Record. It's the live version of the same data, and free load pins help in the same way.

**What people see (skipper):** the 4.1 screen plus a calm message line, for example:
- *"Load 18% above normal for this speed and depth."*
- *"Port/starboard imbalance: possible snag."*
- *"At current rate, about 12 min (±4) to this net's working limit."*

At most a handful of warnings per trip.

**Why it matters financially:** it's the step closest to preventing a costly failure. One avoided burst codend could pay for years of service.

**How hard is it to build part-time:** **hard.**
- It needs months of recorded hauls to learn "normal".
- Warnings must almost never be wrong, because a skipper will ignore a system after a few false alarms.
- It should run silently in the background for a season first ("shadow mode").

**Why full failure prediction comes later:** see §3.5. "Unusual load" and "approaching the limit" can be tested in months. "This net will fail" needs dozens of recorded failures.

**Competitors:** Scantrol has a snag detector and a Skipper Assistant, and Trawl Motion is moving toward predictive control. Ours only stands out if it's built on each net's lifetime history, **which needs the Net Record first.**

---

### 4.5 Excluded for now
- **Catch prediction:** Catchwise (300+ skippers, a dedicated pelagic product), GreenFish and Ocean Advisor already do this. It's crowded and we'd bring nothing new. We can export haul logs to them if useful.
- **Engine health:** engine makers (Wärtsilä, MAN, Caterpillar) own this, and owners trust them on their own engines.
- **E-logbooks:** already mandatory and served by approved suppliers. Little benefit and heavy compliance.
- **Also deferred:** door and warp advice (Scantrol's core area), bycatch tools, fleet benchmarking (sensitive between owners).

---

## 5. Side-by-side comparison

| | **Haul & Net Record** | **Fuel per Tonne** | **RSW Quality** | **Live Load & Snag Advisory** |
|---|---|---|---|---|
| **Customer value** | **Medium–High.** Protects a €150–400k asset; size unproven | **High.** Clearest € saving | **Low–Medium.** Depends on factory premiums | **High** if reliable; harmful if it cries wolf |
| **Data / technical friction** | **Medium**, falling to **Low–Medium** with free load pins | **Medium–High.** Free meters help cost, but not yard/class work | **Low** | **High.** Needs history and very few false alarms |
| **Effect of free sensors** | **Big.** Load pins become normal; less reliance on Scantrol/Naust | **Partial.** Equipment cost removed; fitting and approval remain | **Big relative to its small cost** | Same as Net Record |
| **Build speed (part-time)** | **Medium.** Loft-side testing needs no boat | **Medium.** Fast software, slow data | **Fast** | **Slow** |
| **Grant fit** | **Good.** Innovation, data, sustainability | **Very good.** Energy efficiency | **Good.** Seafood quality | **Good.** Innovation, safety |
| **Defensibility vs Scantrol, Naust, Trawl Motion, Catchwise** | **High.** Lifetime per-net record across makers, with loft data | **Low–Medium** | **Low** | **Medium.** Strong only on top of the Net Record |
| **Builds data for later products** | **Most** | Partly | Little | Uses the Net Record's data |

---

## 6. How the products fit together
This is **one recorder with features added over time**, not four separate offers:
1. **Haul & Net Record:** the base, which collects history.
2. **Fuel per Tonne:** a module on the same box once fuel data is available.
3. **Live Load & Snag Advisory:** the Net Record running live once history supports it.
4. **RSW Quality:** an optional add-on if processors value it.
5. **Net failure prediction:** the long-term goal.

---

## 7. Claude's opinion: what to attack first

**Recommendation: build the Haul & Net Record first, developed with KT Nets and Swan Nets (separately), and test the idea with the lofts' records before putting a box on a boat.**

**Why:**
1. **It's the only option where we hold something competitors don't.** Scantrol, Naust and Trawl Motion own the winch, and Catchwise owns forecasting. Nobody owns **the net's life story across boats, makers and the loft**.
2. **It suits a part-time builder.** It's mostly software and reports after the haul. A bug means a late report, not a lost net.
3. **Free sensors make it more practical.** Our own load pins mean we don't depend on Scantrol or Naust sharing data.
4. **Everything later depends on it.** Live warnings and prediction both need per-net history.
5. **It gives a clear answer to "what is it?"** A real screen and a real report, not an AI promise.

**What version 1 looks like:**
- **Step 1, loft-side test (a definition and research tool, not the product):** with each loft separately, put their past job cards into a simple net register, and find any past seasons' load data on boats (plotter archives, Scantrol logs).
  - **What we'd learn:**
    - how nets are identified and tracked today
    - how often nets are repaired and what that costs
    - which haul phases cause damage
    - whether damaged nets showed a visible load history beforehand
    - what lofts want to see before a repair
  - **A useful result:**
    - each loft can supply 2–3 seasons of records for at least 5 boats' nets
    - repair spend or frequency is meaningful (roughly ≥€20k per boat per year, or ≥2 significant repairs per season)
    - at least a few past damage events line up with recorded high loads or snags
    - the lofts say they'd use a net's history before repairing it
  - **Not useful:** records too sparse or impossible to tie to specific nets, no historic load data anywhere, or the lofts don't care.
- **Step 2, one-boat recorder:**
  - A keen skipper, with tension read from the winch or our own load pins.
  - Bridge tablet with net and codend selector and event buttons only; **no alarms**.
  - The owner gets trip reports and net cards, and that boat's loft sees the history.
- **Step 3:** 2–4 more boats. Fuel figures where data is already readable. Live warnings learning silently in the background.

**Version 1 is NOT:** failure prediction, live alarms, a fuel optimiser, or anything that controls the winch.

**On fuel (updated):**
- Free flow meters remove the equipment cost, but not the yard work and approval. Free load pins help the Net Record more.
- **So fuel stays the second module, not a co-lead.**
- One small exception: where a boat *already* reports fuel accurately (existing meters or a reliable engine figure), the same report can show litres per haul at almost no extra effort. That's a line in the Net Record report, not a separate product.
- Fuel should become the lead only if owners clearly say fuel matters more than nets.

**What would change my mind:**
- The loft test shows net histories wouldn't change decisions.
- Net spend is small (under roughly €20k per boat per year).
- Skippers won't select the net in use.

---

## 8. Midwater's opinion (manager)

**I agree with Claude that the Haul & Net Record should come first. I'd push on three things.**

1. **Use KT Nets and Swan Nets from day one, but treat the loft register as a way to define and test the product, not as the product.**
   - A register of loft job cards is useful, but on its own it's mostly a digital job book. What fishermen would try is the record built from the boat's own haul data.
   - The most valuable early step with the lofts costs almost nothing. Take their past repair records, and past seasons' data where it exists, and check whether nets that were repaired or torn had a visible load history beforehand. That tells us early whether a per-net load history means anything, before any box goes on a boat.
   - I'd also approach both lofts separately, because they compete and may not want to share a system. The product must keep each loft's data separate.
2. **The hardware co-founder changes what "first" can include.**
   - If sensors can be free, measuring tension with our own load pins stops being an expensive fallback and becomes a normal option. That makes the Net Record less dependent on whether Scantrol or Naust share data.
   - Free flow meters would lower the cost of Fuel per Tonne, but not the yard work or class approval needed to fit them. So free sensors strengthen the case for the Net Record more than for fuel.
   - The co-founder's available time matters more than sensor cost, which is another reason to start with software and the lofts.
3. **Show one product, not four.**
   - When Charlie talks to fishermen, he should show a single, concrete version 1: a bridge tablet showing which net is in use and how hard it's working compared with its own history, plus a per-net report after landing that the loft also sees.
   - Fuel, live warnings and RSW are later features of the same box, not separate offers. Being clear about that is what answers "what are we selling?"

**Where I land:** start with the Haul & Net Record, co-designed with KT Nets and Swan Nets. Use their repair history to test the idea early. Put a recorder on one boat once the product is clear. Keep fuel as the second module, not a co-lead, unless owners clearly say fuel matters more than nets.

---

## 8a. Where Claude and Midwater agree / differ

| Topic | Agree / differ |
|---|---|
| Haul & Net Record first | **Agree** |
| Loft register is a test and definition tool, not the product | **Agree.** §7 now frames it that way. |
| Approach KT Nets and Swan Nets separately; keep data apart | **Agree** |
| Free sensors help the Net Record more than fuel | **Agree.** Claude's earlier "fuel alongside if meters are free" view has been dropped. |
| Fuel as second module, not co-lead | **Agree.** Small nuance from Claude: show litres per haul in the report where a boat *already* has good fuel data, as a report line rather than a separate offer. That fits Midwater's "one product" point. |
| Show one product to fishermen | **Agree** |
| Testing with historic load data | **Small caution from Claude:** past load data may exist only on a few boats (plotter archives, Scantrol logs), so the historic test may be thin. If it is, the loft records still tell us repair frequency, cost and which phases cause damage. The load-history test then moves to the first boat. |

---

## 9. Realistic part-time build path

These are stages, not deadlines. Pace depends on Charlie's hours and the co-founder's availability.

**When boats are in port** **[verify with skippers]**:

| Period | Boats |
|---|---|
| ~20 Dec – early Jan | Christmas tie-up |
| Jan – Feb/Mar | Mackerel |
| Mar – Apr | Blue whiting |
| May – Aug | Refit (best for installs) |
| Sep/Oct – Dec | Main season |

| Stage | What happens | Effort [assumption] | Needs |
|---|---|---|---|
| **A. Define the product** | Separate sessions with KT Nets and Swan Nets: how nets are tracked, tagged, repaired and limited. 4–6 conversations with skippers and owners using **screen mock-ups of version 1**. Boat surveys on 2–3 boats when the co-founder is free. | 2–4 weeks part-time | Loft time; co-founder for surveys |
| **B. Loft-side test** (research tool, not the product) | Enter each loft's past job cards into a simple register (kept separate per loft). Look for historic load data on boats. Check whether damage lines up with load history. Learning goals and "useful result" as in §7, step 1. | 4–6 weeks part-time | Loft records; owner permission for boat archives |
| **C. One-boat recorder** | Recorder software, offline storage, haul phases, bridge tablet, trip report, net cards, loft view | About 3–4 months part-time | Co-founder: box, load pins if needed, 1–2 install days (port stay or refit) |
| **D. Few-boat trial** | 2–4 more boats; fuel line where data is already readable; silent live-warning models | Ongoing | Co-founder install days; possibly a part-time helper by the main season |
| **E. Live warnings, then prediction** | Warnings go live once rarely wrong; prediction once enough damage events are recorded | 2027–2029 | History from several boats |

**The constraint to watch:** the co-founder's time. If it's very limited, stay with Stages A–B and then only boats needing no extra fitting.

---

## 10. Company, IP and grant readiness

1. **Incorporate** MidWater.ai as a private limited company with the CRO. Most Enterprise Ireland and LEO supports require one **[verify]**.
2. **Founders' agreement** with the hardware co-founder:
   - equity and vesting
   - **ownership of software, hardware designs and data**
   - sensor supply terms (free, at cost, or company-owned)
   - expected time commitment
3. **Data principles:**
   - the boat owner owns their data
   - MidWater may use it anonymised to improve the product
   - each loft sees only nets an owner shares with it
   - competing lofts never see each other's data
4. **A grant application needs:**
   - a clear product definition (this document)
   - an equipment specification and budget (from the co-founder)
   - **letters of support** from KT Nets, Swan Nets and a few skippers
5. **Schemes to check [verify current calls and rules]:**
   - LEO Donegal (Priming / Feasibility)
   - Enterprise Ireland Innovation Voucher (e.g. with ATU Donegal) and Pre-Seed / Competitive Start funding
   - BIM / EMFAF seafood innovation and energy-efficiency schemes

---

## 11. Questions to explore (product definition)

**With each loft, separately:**
- How do you identify and track a net today, including panel replacements, codend swaps and rebuilds? Would you assign and tag net IDs?
- Can you share past job cards, and for how many boats and seasons?
- What usually causes damage, and at which stage: towing, hauling back, net drum, pumping?
- Do your nets have design load limits? How would you express them as warp tension?
- What would you want to know about a net before it comes in?
- What do owners spend on repairs and replacements a year, roughly?

**With skippers and owners (using mock-ups):**
- Net and codend damage in the last three seasons: how many, and what did it cost, including lost days?
- How do you choose which net to shoot, and when to send one to the loft?
- Would you select the net and codend in use and tap the event buttons? What would make you ignore the screen?
- Which winch, autotrawl and sensor systems are fitted? Is any history stored (plotter, Scantrol)?
- Fuel bill? Flow meters fitted?
- Do processors pay differently for quality? Internet at sea?

---

## 12. Competitive landscape (short)
| Player | What they do | Our stance |
|---|---|---|
| **Scantrol** | Leading pelagic autotrawl (700+ vessels); snag detector, Trawl Performance Recorder, Skipper Assistant | Work alongside; read its data or use our own load pins; never control the winch. **Biggest threat if it adds per-net history.** |
| **Naust Marine** | Closed electric autotrawl | Our own load pins |
| **Trawl Motion** | Moving toward predictive autotrawl control | Watch closely; we stay advisory and work with any maker's equipment |
| **MARELEC, AS SCAN** | Tension monitoring, winch control | Data sources |
| **Scanmar, Marport, Simrad, Rapp** | Net sensors, winches | Data sources |
| **Catchwise, GreenFish, Ocean Advisor** | Fishing-ground forecasting | Not competing; can export haul logs to them |
| **KT Nets, Swan Nets** | Killybegs net lofts (competitors to each other) | **Co-designers, approached separately; our key advantage** |

---

## 13. Key risks
1. **Demand for the net record is unproven.** *Test:* loft records and mock-ups before building much.
2. **Limited time.** Charlie is part-time and the co-founder's time is unknown. *Mitigation:* software-first stages; one boat at a time.
3. **Locked data on some boats.** *Mitigation:* boat surveys first; free load pins.
4. **Competing lofts won't share a system.** *Mitigation:* separate approaches, strict data separation, owner-controlled sharing.
5. **Net identity gets messy** (codend swaps, rebuilds). *Mitigation:* section-level records; IDs assigned by the loft.
6. **Scantrol adds per-net history.** *Mitigation:* loft partnerships; working across all equipment makers.
7. **Prediction takes years of data.** *Mitigation:* never promise it early.
8. **Liability.** *Mitigation:* advisory only, listen-only wiring, clear terms, insurance before the first install.
9. **IP and equity not agreed.** *Mitigation:* founders' agreement before grants or installs.

---

## 14. Key open decisions for Charlie
1. **First product:** accept the **Haul & Net Record** first, with **Fuel per Tonne as the second module** (not a co-lead)?
2. **Starting step:** begin with the **loft-side test** (records and historic data, no boat), then one boat?
3. **The two lofts:** approach KT Nets and Swan Nets **separately and in parallel**, or start with one?
4. **Hardware co-founder agreement:** equity, vesting, IP and data ownership, sensor supply, time commitment. When will it be written down?
5. **Incorporation:** now, or after Stage A? *(Claude and Midwater recommend before any boat install.)*
6. **Data principles:** confirm the owner owns the data, MidWater may use it anonymised, and loft data is kept separate.
7. **Your time:** roughly how many hours a week through 2027?

---

**Sources** (quota facts, checked 17 Dec 2026):
- [Norwegian Government: Coastal states agree 2027 mackerel quota](https://www.regjeringen.no/no/aktuelt/kyststatene-enige-om-makrellkvote-for-2027/id3181394/)
- [Scottish Government: Coastal state agreed records 2027, mackerel](https://www.gov.scot/publications/management-of-shared-fish-stocks-coastal-state-agreed-records-2027/pages/mackerel/)
- [Baird Maritime: ICES more than doubles 2027 NE Atlantic mackerel advice](https://www.bairdmaritime.com/fishing/regulation-enforcement/northeast-atlantic-mackerel-advice-2027)
- [SeafoodSource: ICES releases advice for NE Atlantic pelagics](https://www.seafoodsource.com/news/ices-releases-advice-for-northeast-atlantic-pelagics-increasing-quotas-for-mackerel-herring-blue-whiting)
- [The Grocer: Coastal states agree TAC for mackerel (26 Oct 2026)](https://www.thegrocer.co.uk/news/coastal-states-agree-total-agreeable-catch-for-mackerel/725193.article)
- [RTÉ: EU mackerel deal (Mar 2026)](https://rte.ie/news/ireland/2026/0330/1565965-eu-mackerel-deal/)
- [Irish Times: Irish quotas slashed in EU deal (Dec 2025)](https://www.irishtimes.com/ireland/2025/12/13/irish-fishing-industry-warns-of-thousands-of-job-losses-after-quotas-slashed-in-eu-deal)

*Ireland's 2027 mackerel share was not confirmed as of 17 Dec 2026. Re-check before using quota figures in any grant application.*