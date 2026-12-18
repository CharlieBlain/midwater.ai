import Interactive from "./Interactive";

/* ------------------------------------------------------------------
   EXAMPLE DATA ONLY
   Everything below is invented for the screen mockups. It does not
   describe a real vessel, net, loft or haul.
------------------------------------------------------------------- */

type HaulPoint = { haul: number; peak: number; avg: number };

const HAUL_LOADS: HaulPoint[] = [
  { haul: 28, peak: 17.1, avg: 13.6 },
  { haul: 29, peak: 18.0, avg: 14.2 },
  { haul: 30, peak: 16.4, avg: 13.1 },
  { haul: 31, peak: 18.8, avg: 14.9 },
  { haul: 32, peak: 17.5, avg: 13.8 },
  { haul: 33, peak: 19.1, avg: 15.0 },
  { haul: 34, peak: 20.6, avg: 15.8 },
  { haul: 35, peak: 18.2, avg: 14.4 },
  { haul: 36, peak: 16.9, avg: 13.5 },
  { haul: 37, peak: 17.4, avg: 13.9 },
  { haul: 38, peak: 18.1, avg: 14.3 },
  { haul: 39, peak: 16.2, avg: 12.9 },
  { haul: 40, peak: 17.8, avg: 14.1 },
  { haul: 41, peak: 18.5, avg: 14.6 },
  { haul: 42, peak: 17.0, avg: 13.7 },
  { haul: 43, peak: 20.1, avg: 15.6 },
  { haul: 44, peak: 21.4, avg: 15.9 },
  { haul: 45, peak: 18.3, avg: 14.5 },
  { haul: 46, peak: 19.9, avg: 15.4 },
  { haul: 47, peak: 18.2, avg: 14.3 },
];

const BAND_LOW = 15.5;
const BAND_HIGH = 19.5;
const REPAIR_AFTER_HAUL = 35;
const SNAG_HAUL = 44;

const RECENT_HAULS = [
  { haul: 47, date: "14 Dec", towed: "5 h 40", port: "18.2", stbd: "17.9", avg: "14.3", codend: "C2", note: "Good haul" },
  { haul: 46, date: "13 Dec", towed: "6 h 15", port: "19.9", stbd: "19.2", avg: "15.4", codend: "C2", note: "Above normal range" },
  { haul: 45, date: "12 Dec", towed: "4 h 50", port: "18.3", stbd: "17.6", avg: "14.5", codend: "C2", note: "—" },
  { haul: 44, date: "12 Dec", towed: "6 h 05", port: "21.4", stbd: "18.7", avg: "15.9", codend: "C2", note: "Snag · port/stbd imbalance" },
  { haul: 43, date: "11 Dec", towed: "7 h 10", port: "20.1", stbd: "19.8", avg: "15.6", codend: "C2", note: "Above normal range" },
  { haul: 42, date: "02 Dec", towed: "5 h 25", port: "17.0", stbd: "16.8", avg: "13.7", codend: "C2", note: "—" },
  { haul: 41, date: "01 Dec", towed: "6 h 30", port: "18.5", stbd: "18.1", avg: "14.6", codend: "C2", note: "Codend swapped C3 → C2" },
];

const HISTORY = [
  { when: "12 Dec 2026", kind: "event", title: "Snag noted on haul 44", body: "One-tap note from the bridge. Port warp peaked at 21.4 t during towing." },
  { when: "01 Dec 2026", kind: "swap", title: "Codend swap · C3 → C2", body: "Tagged by the skipper at shooting. Each codend keeps its own history." },
  { when: "24 Nov 2026", kind: "inspect", title: "Loft inspection · OK", body: "Checked between trips, no work needed. Recorded by the net loft." },
  { when: "29 Oct 2026", kind: "repair", title: "Repair · belly panel replaced", body: "After haul 35. Loft job card attached to the net record." },
  { when: "02 Sep 2026", kind: "inspect", title: "Loft inspection · Check soon", body: "Wear noted on wing lacing. Logged before the season opened." },
  { when: "Mar 2025", kind: "tag", title: "Net tagged by loft", body: "Net ID assigned and fixed to the headline. Record starts." },
];

/* chart geometry */
const CH = { w: 600, h: 200, left: 34, right: 10, top: 12, bottom: 30, min: 12, max: 23 };
const plotH = CH.h - CH.top - CH.bottom;
const plotW = CH.w - CH.left - CH.right;
const step = plotW / HAUL_LOADS.length;
const y = (v: number) => CH.top + plotH - ((v - CH.min) / (CH.max - CH.min)) * plotH;

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

function Logo() {
  return (
    <svg className="logo-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="14" stroke="#3FE0FF" strokeWidth="1.2" opacity=".35" />
      <circle cx="16" cy="16" r="9" stroke="#3FE0FF" strokeWidth="1.2" opacity=".55" />
      <circle cx="16" cy="16" r="4" stroke="#3FE0FF" strokeWidth="1.2" />
      <path d="M16 2 V30" stroke="#3FE0FF" strokeWidth="1" opacity=".25" />
      <path d="M2 16 H30" stroke="#3FE0FF" strokeWidth="1" opacity=".25" />
      <circle cx="22" cy="12" r="1.6" fill="#3FE0FF" />
    </svg>
  );
}

function FaqIcon() {
  return (
    <span className="ico" aria-hidden="true">
      <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M8 3v10M3 8h10" />
      </svg>
    </span>
  );
}

function ExampleBadge({ children = "Example data" }: { children?: React.ReactNode }) {
  return <span className="example-badge">{children}</span>;
}

/* ---------- bridge tablet (hero) ---------- */
function BridgeTablet() {
  // load trace for the current haul, over this net's normal band
  const trace = "M0 118 C 30 112, 50 96, 80 88 S 130 74, 160 70 S 210 66, 240 62 S 290 60, 320 58";
  return (
    <figure className="tablet reveal delay-2" aria-label="Example bridge tablet screen for the Haul and Net Record, showing example data">
      <div className="tablet-top">
        <span>Bridge · haul in progress</span>
        <ExampleBadge />
      </div>

      <div className="tablet-net">
        <span className="k">Net in use</span>
        <b>Net B + Codend 2</b>
        <span className="s">Haul 47 on this net · tagged at shooting</span>
      </div>

      <div className="tablet-loads">
        <div className="load">
          <span className="k">Port</span>
          <span className="v">18.2<small>t</small></span>
          <span className="bar"><i style={{ width: "74%" }} /></span>
        </div>
        <div className="load">
          <span className="k">Stbd</span>
          <span className="v">17.9<small>t</small></span>
          <span className="bar"><i style={{ width: "72%" }} /></span>
        </div>
      </div>

      <div className="tablet-meta">
        <span>Warp 1,150 m</span>
        <span>Tow 4.1 kn</span>
        <span>Towing · 3 h 12</span>
      </div>

      <div className="tablet-chart">
        <svg viewBox="0 0 320 140" preserveAspectRatio="none" aria-hidden="true">
          <rect x="0" y="48" width="320" height="44" className="band" />
          <path d={trace} className="trace" />
        </svg>
        <div className="tablet-chart-label">
          <span><i className="sw band-sw" /> Normal range for this net</span>
          <span><i className="sw trace-sw" /> This haul</span>
        </div>
      </div>

      <div className="tablet-buttons" aria-hidden="true">
        <span>Snag</span>
        <span>Net damage</span>
        <span>Codend burst</span>
        <span>Gear issue</span>
        <span className="good">Good haul</span>
      </div>

      <figcaption className="tablet-foot">
        Warp tension includes doors, warps, net and catch. The net&apos;s own share is estimated. No alarms in the first version.
      </figcaption>
    </figure>
  );
}

/* ---------- net card (example section) ---------- */
function NetCard() {
  const repairX = CH.left + (HAUL_LOADS.findIndex((h) => h.haul === REPAIR_AFTER_HAUL) + 1) * step;
  return (
    <div className="netcard reveal" role="group" aria-label="Example net card for Net B, using example data">
      <div className="netcard-banner">
        <ExampleBadge>Example data · illustrative mockup, not a real vessel or net</ExampleBadge>
      </div>

      <header className="netcard-head">
        <div>
          <span className="k">Net card</span>
          <h3>Net B</h3>
          <p>1,600 m pelagic trawl · net ID tagged by the loft · in service since Mar 2025</p>
        </div>
        <div className="netcard-status">
          <span className="status-pill amber">Check soon</span>
          <span className="s">3 hauls above this net&apos;s normal range this trip · 1 snag</span>
        </div>
      </header>

      <div className="netcard-tiles">
        <div className="tile">
          <span className="k">Lifetime hauls</span>
          <span className="v">47</span>
        </div>
        <div className="tile">
          <span className="k">Hours towed</span>
          <span className="v">282<small>h</small></span>
        </div>
        <div className="tile">
          <span className="k">Hauls since last repair</span>
          <span className="v">12</span>
        </div>
        <div className="tile">
          <span className="k">Highest peak load</span>
          <span className="v">21.4<small>t · haul 44</small></span>
        </div>
      </div>

      <div className="netcard-grid">
        <div className="netcard-panel">
          <div className="panel-head">
            <span>Peak and average warp load · last 20 hauls</span>
          </div>
          <svg className="loadchart" viewBox={`0 0 ${CH.w} ${CH.h}`} role="img" aria-label="Example bar chart of peak and average warp load per haul, hauls 28 to 47, with a shaded normal range">
            {[12, 15, 18, 21].map((v) => (
              <g key={v}>
                <line x1={CH.left} x2={CH.w - CH.right} y1={y(v)} y2={y(v)} className="grid" />
                <text x={CH.left - 8} y={y(v) + 3} className="axis" textAnchor="end">{v}</text>
              </g>
            ))}
            <rect x={CH.left} y={y(BAND_HIGH)} width={plotW} height={y(BAND_LOW) - y(BAND_HIGH)} className="band" />
            {HAUL_LOADS.map((h, i) => {
              const x = CH.left + i * step + step * 0.2;
              const bw = step * 0.6;
              const above = h.peak > BAND_HIGH;
              return (
                <g key={h.haul}>
                  <rect x={x} y={y(h.peak)} width={bw} height={y(CH.min) - y(h.peak)} rx="2" className={above ? "bar above" : "bar"} />
                  <circle cx={x + bw / 2} cy={y(h.avg)} r="2.6" className="avg" />
                  {(i % 2 === 1 || h.haul === 47) && (
                    <text x={x + bw / 2} y={CH.h - 12} className="axis" textAnchor="middle">{h.haul}</text>
                  )}
                  {h.haul === SNAG_HAUL && (
                    <text x={x + bw / 2} y={y(h.peak) - 6} className="flag" textAnchor="middle">snag</text>
                  )}
                </g>
              );
            })}
            <line x1={repairX} x2={repairX} y1={CH.top} y2={y(CH.min)} className="repair" />
            <text x={repairX + 5} y={CH.top + 10} className="flag repair-label">repair</text>
            <text x={CH.w - CH.right} y={CH.h - 1} className="axis" textAnchor="end">haul</text>
            <text x={2} y={CH.top + 2} className="axis">t</text>
          </svg>
          <div className="legend">
            <span><i style={{ background: "var(--cyan)" }} />Peak load</span>
            <span><i style={{ background: "var(--amber)" }} />Above normal range</span>
            <span><i style={{ background: "var(--fg)" }} />Average load</span>
            <span><i className="legend-band" />Normal range (from this net&apos;s history)</span>
          </div>
        </div>

        <div className="netcard-panel">
          <div className="panel-head">
            <span>Net history</span>
          </div>
          <ol className="timeline">
            {HISTORY.map((e) => (
              <li key={e.when + e.title} className={`tl-${e.kind}`}>
                <span className="tl-when">{e.when}</span>
                <b>{e.title}</b>
                <span className="tl-body">{e.body}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="netcard-panel">
        <div className="panel-head">
          <span>Recent hauls</span>
          <span className="muted">Captured automatically · net and codend tagged by skipper</span>
        </div>
        <div className="table-scroll">
          <table className="haul-table">
            <thead>
              <tr>
                <th scope="col">Haul</th>
                <th scope="col">Date</th>
                <th scope="col">Towed</th>
                <th scope="col">Peak port (t)</th>
                <th scope="col">Peak stbd (t)</th>
                <th scope="col">Avg (t)</th>
                <th scope="col">Codend</th>
                <th scope="col">Notes</th>
              </tr>
            </thead>
            <tbody>
              {RECENT_HAULS.map((r) => (
                <tr key={r.haul}>
                  <td>{r.haul}</td>
                  <td>{r.date}</td>
                  <td>{r.towed}</td>
                  <td className={parseFloat(r.port) > BAND_HIGH ? "hi" : undefined}>{r.port}</td>
                  <td className={parseFloat(r.stbd) > BAND_HIGH ? "hi" : undefined}>{r.stbd}</td>
                  <td>{r.avg}</td>
                  <td>{r.codend}</td>
                  <td className="note">{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="netcard-foot">
        Load is warp tension from the winch system, or from load pins where the winch won&apos;t share it. It includes
        doors, warps, net and catch; the net&apos;s own share is estimated. The working limit comes from the best source
        available (loft or maker figures, a loft calculation, the skipper&apos;s own limit, or the net&apos;s own history),
        and the report says which.
      </p>
    </div>
  );
}

export default function Page() {
  return (
    <>
      {/* ============ NAV ============ */}
      <header className="nav" id="nav">
        <div className="nav-inner">
          <a href="#top" className="logo" aria-label="MidWater home">
            <Logo />
            <span>
              MidWater<span style={{ color: "var(--cyan)" }}>.</span>ai
            </span>
          </a>
          <button className="menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="navLinks" id="menuBtn">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M3 7h18M3 12h18M3 17h18" />
            </svg>
          </button>
          <nav className="nav-links" id="navLinks" aria-label="Primary">
            <a href="#record">Haul &amp; Net Record</a>
            <a href="#example">Example net card</a>
            <a href="#how">How it works</a>
            <a href="#fuel">Fuel per Tonne</a>
            <a href="#about">Where we are</a>
          </nav>
          <a href="#contact" className="btn btn-primary nav-cta">
            Talk to us
            <Arrow />
          </a>
        </div>
      </header>

      <main id="top">
        {/* ============ HERO ============ */}
        <section className="hero">
          <svg className="contour" viewBox="0 0 1440 800" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="cg" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#3FE0FF" stopOpacity=".0" />
                <stop offset=".5" stopColor="#3FE0FF" stopOpacity=".22" />
                <stop offset="1" stopColor="#3FE0FF" stopOpacity=".0" />
              </linearGradient>
            </defs>
            <g fill="none" stroke="url(#cg)" strokeWidth="1">
              <path d="M-20 620 C 220 580, 420 660, 720 580 S 1240 480, 1500 540" />
              <path d="M-20 560 C 220 520, 420 600, 720 520 S 1240 420, 1500 480" />
              <path d="M-20 500 C 220 460, 420 540, 720 460 S 1240 360, 1500 420" />
              <path d="M-20 440 C 220 400, 420 480, 720 400 S 1240 300, 1500 360" />
              <path d="M-20 380 C 220 340, 420 420, 720 340 S 1240 240, 1500 300" />
              <path d="M-20 320 C 220 280, 420 360, 720 280 S 1240 180, 1500 240" />
              <path d="M-20 260 C 220 220, 420 300, 720 220 S 1240 120, 1500 180" />
            </g>
          </svg>

          <div className="wrap">
            <div className="hero-grid">
              <div>
                <span className="eyebrow reveal">Killybegs · Haul &amp; Net Record</span>
                <h1 className="reveal delay-1" style={{ marginTop: 22 }}>
                  A lifetime record for <span className="accent">every net</span> and codend.
                </h1>
                <p className="hero-sub reveal delay-2">
                  MidWater records each haul automatically from the systems already on the boat &mdash; winch,
                  autotrawl, net sensors and GPS &mdash; and builds a history for every net and codend that the
                  skipper, the owner and the net loft can all see.
                </p>
                <p className="hero-sub hero-sub-2 reveal delay-2">
                  Where a winch system won&apos;t share its data, load pins in the towing blocks fill the gap. The
                  skipper&apos;s only routine job is to tag which net and codend are out.
                </p>
                <div className="hero-ctas reveal delay-3">
                  <a href="#contact" className="btn btn-primary">
                    Talk to us
                    <Arrow />
                  </a>
                  <a href="#example" className="btn btn-ghost">
                    See an example net card
                  </a>
                </div>
                <div className="hero-meta reveal delay-3">
                  <span><i></i> Early stage · shaping it with Killybegs skippers and net lofts</span>
                  <span>Listen-only · never controls the winch</span>
                </div>
              </div>

              <BridgeTablet />
            </div>
          </div>
        </section>

        {/* ============ PROBLEM ============ */}
        <section id="problem" className="sec-top-line">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <span className="eyebrow reveal">The problem</span>
                <h2 className="reveal delay-1" style={{ marginTop: 18 }}>
                  A net&apos;s history lives in the skipper&apos;s head and the loft&apos;s job book.
                </h2>
              </div>
              <p className="lead reveal delay-2">
                A pelagic trawler already measures a lot: warp tension, net sensors, position, engine. Most of it
                shows on a screen and is gone, or stays locked inside one maker&apos;s system. Nobody keeps a running
                history of each net.
              </p>
            </div>

            <div className="q-grid reveal">
              <div className="q">
                <span className="q-label">Question 01</span>
                <p className="q-text">How many hard hauls has Net B done since its last repair?</p>
              </div>
              <div className="q">
                <span className="q-label">Question 02</span>
                <p className="q-text">Which net should go out on a big mark in a rising sea?</p>
              </div>
              <div className="q">
                <span className="q-label">Question 03</span>
                <p className="q-text">Was that tear caused by overload, or by wear?</p>
              </div>
            </div>
            <p className="q-note reveal">These should be easy questions. Today they usually aren&apos;t.</p>
          </div>
        </section>

        {/* ============ THE RECORD ============ */}
        <section id="record" style={{ paddingTop: 24 }}>
          <div className="wrap">
            <div className="sec-head">
              <div>
                <span className="eyebrow reveal">The Haul &amp; Net Record</span>
                <h2 className="reveal delay-1" style={{ marginTop: 18 }}>One record. Three people who need it.</h2>
              </div>
              <p className="lead reveal delay-2">
                Every haul, how hard it was loaded, every snag and every repair &mdash; kept against the net and
                codend that were in the water. Nets are recorded in sections, so a swapped codend or a replaced
                panel keeps its own history.
              </p>
            </div>

            <div className="products">
              <article className="card reveal">
                <div className="card-num">01 / Skipper</div>
                <div className="card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="4" width="18" height="13" rx="2" />
                    <path d="M8 21h8M12 17v4" />
                    <path d="M6 13l3-3 3 2 5-5" />
                  </svg>
                </div>
                <h3>On the bridge tablet</h3>
                <p>
                  Which net and codend are out, how hard each warp is working, and how this haul compares with
                  that net&apos;s own normal range. One tap to note a snag, damage or a burst codend. Simple by
                  design, and no alarms in the first version.
                </p>
                <div className="pill-row">
                  <span className="pill">Net + codend tag</span>
                  <span className="pill">Port / stbd load</span>
                  <span className="pill">One-tap notes</span>
                </div>
              </article>

              <article className="card reveal delay-1">
                <div className="card-num">02 / Owner</div>
                <div className="card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M6 3h9l4 4v14H6z" />
                    <path d="M15 3v4h4" />
                    <path d="M9 12h7M9 16h7M9 8h3" />
                  </svg>
                </div>
                <h3>A report after each trip</h3>
                <p>
                  Every haul with peak load per warp, time in each phase &mdash; shooting, towing, hauling back,
                  net drum, pumping &mdash; and any events. Plus a net card for each net: lifetime hauls, hard
                  hauls, snags and repairs.
                </p>
                <div className="pill-row">
                  <span className="pill">Haul table</span>
                  <span className="pill">Net cards</span>
                  <span className="pill">Haul phases</span>
                </div>
              </article>

              <article className="card reveal delay-2">
                <div className="card-num">03 / Net loft</div>
                <div className="card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 5h18M3 5l3 14h12l3-14" />
                    <path d="M8 5l2 14M16 5l-2 14M4.5 12h15" />
                  </svg>
                </div>
                <h3>Before a net comes in</h3>
                <p>
                  The loft sees a net&apos;s history before it arrives &mdash; hard hauls, snags, and which haul
                  phase they happened in &mdash; and records the repair back into it. Each loft sees only the nets
                  an owner chooses to share with it.
                </p>
                <div className="pill-row">
                  <span className="pill">Shared by owner</span>
                  <span className="pill">Repair records</span>
                  <span className="pill">Inspections</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ============ EXAMPLE NET CARD ============ */}
        <section id="example">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <span className="eyebrow reveal">Rough screen · example data</span>
                <h2 className="reveal delay-1" style={{ marginTop: 18 }}>What a net card could look like.</h2>
              </div>
              <p className="lead reveal delay-2">
                This is a rough mockup we bring to early conversations with skippers, owners and net lofts. Every
                number on it is made up. We want to hear what&apos;s missing, what&apos;s wrong and what you&apos;d
                actually use.
              </p>
            </div>

            <NetCard />
          </div>
        </section>

        {/* ============ HOW IT WORKS ============ */}
        <section id="how">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <span className="eyebrow reveal">How it works</span>
                <h2 className="reveal delay-1" style={{ marginTop: 18 }}>It listens. It doesn&apos;t touch anything.</h2>
              </div>
              <p className="lead reveal delay-2">
                A small recorder box on the bridge copies what the boat&apos;s equipment already sends to the
                plotter and screens. It never sends commands to a winch, engine or anything else.
              </p>
            </div>

            <div className="steps reveal">
              <div className="step">
                <span className="step-num">STEP 01</span>
                <div className="step-bar" />
                <h3>Look at the boat first</h3>
                <p>While the boat is in port we check what&apos;s fitted, what reaches the plotter, and mark each signal as readable, possibly readable, or locked.</p>
              </div>
              <div className="step">
                <span className="step-num">STEP 02</span>
                <div className="step-bar" style={{ opacity: 0.7 }} />
                <h3>Capture automatically</h3>
                <p>The recorder reads winch and autotrawl tension, warp length, net sensors and GPS. Hauls and haul phases are picked out by the software, not typed in by the crew.</p>
              </div>
              <div className="step">
                <span className="step-num">STEP 03</span>
                <div className="step-bar" style={{ opacity: 0.5 }} />
                <h3>Load pins where needed</h3>
                <p>If a winch system won&apos;t share tension, load pins in the towing blocks feed the recorder instead. Still automatic &mdash; nothing to write down.</p>
              </div>
              <div className="step">
                <span className="step-num">STEP 04</span>
                <div className="step-bar" style={{ opacity: 0.35 }} />
                <h3>One tap from the skipper</h3>
                <p>No boat system knows which net is out, so the skipper tags the net and codend at shooting. The event buttons are optional extras.</p>
              </div>
            </div>

            <div className="data-list reveal" style={{ marginTop: 20 }}>
              <div className="data-item">
                <span className="k">Winch / autotrawl</span>
                <span className="v">Tension per warp, warp length, winch speed</span>
                <span className="s">Read where the system shares it</span>
              </div>
              <div className="data-item">
                <span className="k">Net sensors</span>
                <span className="v">Door spread, depth, catch sensors</span>
                <span className="s">Usually already sent to the plotter</span>
              </div>
              <div className="data-item">
                <span className="k">GPS</span>
                <span className="v">Position, speed, heading</span>
                <span className="s">Standard marine data</span>
              </div>
              <div className="data-item">
                <span className="k">Load pins</span>
                <span className="v">Tension in the towing blocks</span>
                <span className="s">Fallback where winch data is locked</span>
              </div>
              <div className="data-item">
                <span className="k">At sea</span>
                <span className="v">Works offline on the bridge</span>
                <span className="s">Uploads over 4G or Wi-Fi in port</span>
              </div>
              <div className="data-item">
                <span className="k">Engine &amp; fuel</span>
                <span className="v">For the Fuel per Tonne module</span>
                <span className="s">Where fuel data is accurate</span>
              </div>
            </div>
            <p className="data-note reveal">What can be read varies from boat to boat. That&apos;s why we look first, before anything is fitted.</p>
          </div>
        </section>

        {/* ============ FUEL + LATER ============ */}
        <section id="fuel" style={{ paddingTop: 24 }}>
          <div className="wrap">
            <div className="sec-head">
              <div>
                <span className="eyebrow reveal">On the same box, later</span>
                <h2 className="reveal delay-1" style={{ marginTop: 18 }}>One recorder, added to over time.</h2>
              </div>
              <p className="lead reveal delay-2">
                The Haul &amp; Net Record comes first. Other features are added to the same recorder once the
                data supports them &mdash; not sold as separate products.
              </p>
            </div>

            <div className="modules">
              <article className="card reveal">
                <div className="card-num">Second module</div>
                <h3>Fuel per Tonne</h3>
                <p>
                  How much fuel each haul, trip and tonne takes, and where it goes &mdash; steaming, towing,
                  pumping. It uses the engine&apos;s own fuel figures where they&apos;re accurate, or flow meters on
                  the fuel lines where they aren&apos;t. Where a boat already has good fuel data, litres per haul can
                  appear in the same trip report.
                </p>
                <div className="example-row">
                  <ExampleBadge />
                  <span className="mono">Trip 14 · 38,400 L · 21 L per tonne · steaming 62% · towing 30% · other 8%</span>
                </div>
              </article>

              <article className="card reveal delay-1">
                <div className="card-num">Further off</div>
                <h3>Advisories, carefully</h3>
                <p>
                  Live advice &mdash; &ldquo;load unusual for this net&rdquo;, &ldquo;possible snag&rdquo; &mdash; only
                  comes once there&apos;s enough history to trust it, and runs quietly in the background (shadow mode)
                  for a season before a skipper ever sees it. Warning that a net is about to fail needs far more:
                  roughly 50&ndash;100 recorded damage events across 8&ndash;10 boats. That&apos;s years of
                  history, and it starts with the record.
                </p>
                <div className="pill-row">
                  <span className="pill">No alarms in version 1</span>
                  <span className="pill">Shadow mode first</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ============ WHERE WE ARE ============ */}
        <section id="about">
          <div className="wrap">
            <div className="callout reveal">
              <div>
                <span className="callout-tag">Where we are</span>
                <h2>Early, and building it with the people who use nets.</h2>
                <p style={{ marginTop: 18, fontSize: 16, maxWidth: "56ch", color: "var(--fg-2)" }}>
                  MidWater is a small, early-stage project based in Killybegs. We&apos;re working out the first
                  version with local skippers, owners and net lofts &mdash; showing rough screens like the one
                  above and asking what would actually be useful before building much.
                </p>
                <ul>
                  <li>
                    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 10l4 4 8-9" /></svg>
                    How are nets identified and tracked today, through codend swaps, panel repairs and rebuilds?
                  </li>
                  <li>
                    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 10l4 4 8-9" /></svg>
                    What has net and codend damage cost over the last few seasons, including lost days?
                  </li>
                  <li>
                    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 10l4 4 8-9" /></svg>
                    Would a skipper tag the net in use? What would make you ignore the screen?
                  </li>
                </ul>
              </div>

              <aside className="callout-card" aria-label="How we intend to handle data">
                <span className="label">Data · how we intend to handle it</span>
                <hr />
                <p className="row-p">The boat owner owns the data.</p>
                <p className="row-p">Each net loft sees only the nets an owner chooses to share with it.</p>
                <p className="row-p">Competing lofts never see each other&apos;s data, customers or repairs.</p>
                <p className="row-p">If a net is sold, the owner decides whether its history goes with it.</p>
                <hr />
                <p style={{ fontSize: 13, color: "var(--fg-3)", lineHeight: 1.55, margin: 0 }}>
                  These are our starting principles and will be agreed properly with owners and lofts.
                </p>
              </aside>
            </div>
          </div>
        </section>

        {/* ============ FAQ ============ */}
        <section id="faq" style={{ paddingTop: 24 }}>
          <div className="wrap">
            <div className="sec-head">
              <div>
                <span className="eyebrow reveal">FAQ</span>
                <h2 className="reveal delay-1" style={{ marginTop: 18 }}>Straight answers.</h2>
              </div>
              <p className="lead reveal delay-2">
                Where the honest answer is &ldquo;we don&apos;t know yet&rdquo;, we&apos;ve said so.
              </p>
            </div>

            <div className="faq-list reveal">
              <details className="faq" open>
                <summary>
                  Will it interfere with my winch or autotrawl?
                  <FaqIcon />
                </summary>
                <div className="answer">
                  No. The recorder only listens to what your equipment already sends to the plotter and screens.
                  It never sends commands to a winch, engine or anything else.
                </div>
              </details>
              <details className="faq">
                <summary>
                  What has to be fitted?
                  <FaqIcon />
                </summary>
                <div className="answer">
                  A small recorder box on the bridge and a tablet. Where the winch or autotrawl won&apos;t share
                  tension data, load pins in the towing blocks may be needed as well. We look at the boat in port
                  first, so you know what&apos;s involved before anything is fitted.
                </div>
              </details>
              <details className="faq">
                <summary>
                  What does the skipper have to do?
                  <FaqIcon />
                </summary>
                <div className="answer">
                  Tag which net and codend are in use at shooting &mdash; one tap, or confirm it after the haul.
                  Everything else is captured automatically. The snag, damage and codend buttons are there if
                  you want them.
                </div>
              </details>
              <details className="faq">
                <summary>
                  Will it warn me before a net fails?
                  <FaqIcon />
                </summary>
                <div className="answer">
                  Not in the first version, and we won&apos;t pretend otherwise. Predicting failures needs many
                  recorded damage events across several boats, and nobody has that data yet. The record is how it
                  gets built. Any live advice will run quietly in shadow mode first, and only go in front of a
                  skipper once it&apos;s rarely wrong.
                </div>
              </details>
              <details className="faq">
                <summary>
                  Does it need internet at sea?
                  <FaqIcon />
                </summary>
                <div className="answer">
                  No. Everything on the bridge works offline. Data uploads over 4G or harbour Wi-Fi when you&apos;re
                  back in port.
                </div>
              </details>
              <details className="faq">
                <summary>
                  What does it cost?
                  <FaqIcon />
                </summary>
                <div className="answer">
                  We haven&apos;t set pricing. Right now we&apos;re talking to fishermen and net lofts to get the
                  product right, not selling.
                </div>
              </details>
            </div>
          </div>
        </section>

        {/* ============ CONTACT ============ */}
        <section id="contact">
          <div className="wrap">
            <div className="final reveal">
              <svg className="final-bg" viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true">
                <g fill="none" stroke="#3FE0FF" strokeOpacity=".18" strokeWidth="1">
                  <path d="M0 320 C 200 280, 400 360, 600 300 S 1000 220, 1200 280" />
                  <path d="M0 280 C 200 240, 400 320, 600 260 S 1000 180, 1200 240" />
                  <path d="M0 240 C 200 200, 400 280, 600 220 S 1000 140, 1200 200" />
                  <path d="M0 200 C 200 160, 400 240, 600 180 S 1000 100, 1200 160" />
                  <path d="M0 160 C 200 120, 400 200, 600 140 S 1000 60, 1200 120" />
                </g>
              </svg>
              <span className="eyebrow" style={{ position: "relative" }}>Talk to us</span>
              <h2 style={{ marginTop: 22, position: "relative" }}>How do you keep track of your nets today?</h2>
              <p style={{ position: "relative" }}>
                If you skipper or own a pelagic boat, or work in a net loft, we&apos;d like to hear from you &mdash;
                what you track now, what goes wrong, and whether a record like this would help. Drop us a line.
              </p>
              <div className="ctas" style={{ position: "relative" }}>
                <a href="mailto:hello@midwater.ai?subject=Haul%20%26%20Net%20Record" className="btn btn-primary">
                  Email hello@midwater.ai
                  <Arrow />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ============ FOOTER ============ */}
      <footer>
        <div className="wrap">
          <div className="foot">
            <div>
              <a href="#top" className="logo" style={{ marginBottom: 14 }}>
                <Logo />
                <span>MidWater<span style={{ color: "var(--cyan)" }}>.</span>ai</span>
              </a>
              <p>A Haul &amp; Net Record for pelagic trawlers. Built in Killybegs with skippers and net lofts.</p>
            </div>

            <div>
              <h5>Product</h5>
              <a href="#record">Haul &amp; Net Record</a>
              <a href="#example">Example net card</a>
              <a href="#how">How it works</a>
              <a href="#fuel">Fuel per Tonne</a>
            </div>

            <div>
              <h5>More</h5>
              <a href="#about">Where we are</a>
              <a href="#faq">FAQ</a>
              <a href="#contact">Talk to us</a>
            </div>

            <div>
              <h5>Contact</h5>
              <p style={{ fontSize: 14, color: "var(--fg-2)", lineHeight: 1.65 }}>
                Killybegs<br />
                Co. Donegal, Ireland
              </p>
              <a href="mailto:hello@midwater.ai" style={{ marginTop: 8 }}>hello@midwater.ai</a>
            </div>
          </div>

          <div className="foot-bottom">
            <span>© 2026 MidWater</span>
            <span>Screens shown on this page use example data.</span>
          </div>
        </div>
      </footer>

      <Interactive />
    </>
  );
}
