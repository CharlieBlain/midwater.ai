import Interactive from "./Interactive";

export default function Page() {
  return (
    <>
      {/* ============ NAV ============ */}
      <header className="nav" id="nav">
        <div className="nav-inner">
          <a href="#top" className="logo" aria-label="MidWater home">
            <svg className="logo-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <circle cx="16" cy="16" r="14" stroke="#3FE0FF" strokeWidth="1.2" opacity=".35" />
              <circle cx="16" cy="16" r="9" stroke="#3FE0FF" strokeWidth="1.2" opacity=".55" />
              <circle cx="16" cy="16" r="4" stroke="#3FE0FF" strokeWidth="1.2" />
              <path d="M16 2 V30" stroke="#3FE0FF" strokeWidth="1" opacity=".25" />
              <path d="M2 16 H30" stroke="#3FE0FF" strokeWidth="1" opacity=".25" />
              <circle cx="22" cy="12" r="1.6" fill="#3FE0FF" />
            </svg>
            <span>
              MidWater<span style={{ color: "var(--cyan)" }}>.</span>ai
            </span>
          </a>
          <button className="menu-btn" aria-label="Open menu" id="menuBtn">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M3 7h18M3 12h18M3 17h18" />
            </svg>
          </button>
          <nav className="nav-links" id="navLinks" aria-label="Primary">
            <a href="#products">Products</a>
            <a href="#why-us">Why us</a>
            <a href="#pilot">Pilot programme</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <a href="#" className="btn btn-primary nav-cta" data-open-modal="">
            Book a demo
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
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
                <span className="eyebrow reveal">Killybegs · Built with the fleet</span>
                <h1 className="reveal delay-1" style={{ marginTop: 22 }}>
                  Know which marks pay <span className="accent">before</span> you shoot the net.
                </h1>
                <p className="hero-sub reveal delay-2">
                  MidWater turns the sonar, sensor, and historical haul data already on your trawler
                  into clear bridge-side recommendations &mdash; smarter tows, cleaner catches,
                  and landings that grade at the top of the auction.
                </p>
                <div className="hero-ctas reveal delay-3">
                  <a href="#" className="btn btn-primary" data-open-modal="">
                    Book a demo
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </a>
                  <a href="#how" className="btn btn-ghost">
                    See it in action
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M5 3l8 5-8 5V3z" />
                    </svg>
                  </a>
                </div>
                <div className="hero-meta reveal delay-3">
                  <span><i></i> Pilot vessels onboard · Q3 2026</span>
                  <span>Works with Simrad SU90 / SX90 · Furuno FCV / FSV</span>
                </div>
              </div>

              <div className="sonar reveal delay-2" aria-label="Stylised sonar display showing identified mackerel school">
                <svg className="sonar-grid" viewBox="0 0 400 400" aria-hidden="true">
                  <defs>
                    <radialGradient id="rg" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#3FE0FF" stopOpacity=".18" />
                      <stop offset="60%" stopColor="#3FE0FF" stopOpacity=".04" />
                      <stop offset="100%" stopColor="#3FE0FF" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="200" cy="200" r="190" fill="url(#rg)" />
                  <g fill="none" stroke="#3FE0FF" strokeOpacity=".18">
                    <circle cx="200" cy="200" r="60" />
                    <circle cx="200" cy="200" r="110" />
                    <circle cx="200" cy="200" r="160" />
                    <line x1="200" y1="20" x2="200" y2="380" />
                    <line x1="20" y1="200" x2="380" y2="200" />
                    <line x1="60" y1="60" x2="340" y2="340" />
                    <line x1="60" y1="340" x2="340" y2="60" />
                  </g>
                </svg>
                <svg className="sonar-sweep" viewBox="0 0 400 400" aria-hidden="true">
                  <defs>
                    <linearGradient id="sweep" x1="0" x2="1" y1="0" y2="0">
                      <stop offset="0" stopColor="#3FE0FF" stopOpacity="0" />
                      <stop offset="1" stopColor="#3FE0FF" stopOpacity=".55" />
                    </linearGradient>
                  </defs>
                  <path d="M200 200 L200 20 A180 180 0 0 1 380 200 Z" fill="url(#sweep)" />
                </svg>
                <svg className="sonar-marks" viewBox="0 0 400 400" aria-hidden="true">
                  <circle cx="265" cy="150" r="3.5" />
                  <circle cx="278" cy="158" r="2.2" className="dim" />
                  <circle cx="252" cy="142" r="2.6" className="dim" />
                  <circle cx="120" cy="245" r="2.2" className="dim" />
                  <circle cx="135" cy="260" r="1.8" className="dim" />
                  <circle cx="310" cy="280" r="1.6" className="dim" />
                  <g stroke="#3FE0FF" strokeWidth="1" fill="none" opacity=".75">
                    <circle cx="265" cy="150" r="22" />
                  </g>
                  <g stroke="#3FE0FF" strokeWidth="1" fill="none" opacity=".25" strokeDasharray="3 3">
                    <line x1="265" y1="150" x2="265" y2="80" />
                  </g>
                </svg>
                <div className="sonar-hud">
                  <div className="row">
                    <span className="pill">SU90 · 200 kHz</span>
                    <span className="pill">54.6° N · 10.8° W</span>
                  </div>
                  <div className="row" style={{ alignItems: "flex-end" }}>
                    <span className="pill">Depth 142 m</span>
                    <span className="pill" style={{ color: "var(--cyan)" }}>● 3 marks</span>
                  </div>
                </div>
                <div className="sonar-callout" aria-hidden="true">
                  MARK 01 &middot; CONFIDENCE 0.91
                  <b>Mackerel · 38&ndash;46 t est.</b>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ TRUST STRIP ============ */}
        <section className="trust" style={{ paddingTop: 34, paddingBottom: 34 }}>
          <div className="wrap">
            <div className="trust-inner">
              <span className="trust-label">Built for the fleets of Killybegs, Castletownbere, Peterhead — and beyond.</span>
              <div className="trust-marks" aria-label="Pilot fleet partners (placeholder)">
                <span>KFO Member</span>
                <span>BIM Partner</span>
                <span>EMFAF Eligible</span>
                <span>Marine Institute</span>
                <span>Údarás na Gaeltachta</span>
              </div>
            </div>
          </div>
        </section>

        {/* ============ PROBLEM ============ */}
        <section id="problem">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <span className="eyebrow reveal">The problem</span>
                <h2 className="reveal delay-1" style={{ marginTop: 18 }}>
                  A goldmine of data,<br />almost none of it used.
                </h2>
              </div>
              <p className="lead reveal delay-2">
                Every modern pelagic trawler is sitting on terabytes of sonar pings, sensor logs and
                electronic logbook entries. Almost none of it gets fed back into the next decision &mdash;
                the next tow, the next steam, the next port call.
              </p>
            </div>

            <div className="stat-grid reveal">
              <div className="stat">
                <div>
                  <div className="stat-label">Quality loss / trip</div>
                  <div className="stat-num">€42k<small>avg</small></div>
                </div>
                <p className="stat-desc">Value lost to grade downgrades on a single 800 t mackerel landing when RSW tank quality slips by one auction grade.</p>
                <div className="src">Modelled · 2024 KFO landings</div>
              </div>
              <div className="stat">
                <div>
                  <div className="stat-label">Underperforming tows</div>
                  <div className="stat-num">38<small>%</small></div>
                </div>
                <p className="stat-desc">Share of pelagic tows that come back below skipper&apos;s pre-shot estimate &mdash; bait balls, mixed marks, ghost echoes, missed schools.</p>
                <div className="src">Industry interviews · 12 vessels</div>
              </div>
              <div className="stat">
                <div>
                  <div className="stat-label">Choke-species closure</div>
                  <div className="stat-num">€1.8M<small>+</small></div>
                </div>
                <p className="stat-desc">Cost to a single vessel of an early-season blue whiting closure triggered by unintended bycatch over a 14-day window.</p>
                <div className="src">Public quota uptake records</div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ PRODUCTS ============ */}
        <section id="products" style={{ paddingTop: 24 }}>
          <div className="wrap">
            <div className="sec-head">
              <div>
                <span className="eyebrow reveal">One platform · three jobs</span>
                <h2 className="reveal delay-1" style={{ marginTop: 18 }}>From the bridge to the auction floor.</h2>
              </div>
              <p className="lead reveal delay-2">
                Three connected products that share the same data, the same vessel, and the same crew.
                Run them on day one or roll them in one at a time.
              </p>
            </div>

            <div className="products">
              <article className="card reveal">
                <div className="card-num">01 / Catch Prediction</div>
                <div className="card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="5" />
                    <circle cx="12" cy="12" r="1.4" fill="currentColor" />
                    <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
                  </svg>
                </div>
                <h3>Tow on the marks that pay.</h3>
                <p>
                  We score every mark on your sonar &mdash; species, biomass, grade &mdash; using the same
                  signatures, water-column data and historical hauls your skipper already reads, just
                  made explicit. Stop towing on bait balls and ghost echoes.
                </p>
                <div className="pill-row">
                  <span className="pill">SU90 / SX90</span>
                  <span className="pill">SST + Chl-a</span>
                  <span className="pill">Lunar / tide</span>
                </div>
                <div className="card-foot">
                  <a href="#" className="btn-link">
                    Learn more
                    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M2 6h8M7 3l3 3-3 3" />
                    </svg>
                  </a>
                </div>
              </article>

              <article className="card reveal delay-1">
                <div className="card-num">02 / Catch Quality &amp; Loss</div>
                <div className="card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 4h14v9a7 7 0 0 1-14 0V4z" />
                    <path d="M5 9h14" />
                    <path d="M9 14c1 1 2 1 3 0s2-1 3 0" />
                    <path d="M9 4V2M15 4V2" />
                  </svg>
                </div>
                <h3>Land at top grade. Every time.</h3>
                <p>
                  Real-time RSW tank monitoring and per-tank quality scoring from the moment the cod-end
                  comes aboard. We forecast quality decay and tell you the latest hour you can keep fishing
                  before steam-for-port costs you a grade.
                </p>
                <div className="pill-row">
                  <span className="pill">RSW −1.0 → +0.5 °C</span>
                  <span className="pill">K-value model</span>
                  <span className="pill">Per-tank</span>
                </div>
                <div className="card-foot">
                  <a href="#" className="btn-link">
                    Learn more
                    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M2 6h8M7 3l3 3-3 3" />
                    </svg>
                  </a>
                </div>
              </article>

              <article className="card reveal delay-2">
                <div className="card-num">03 / Bycatch &amp; Quota</div>
                <div className="card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 10h18" />
                    <path d="M7 14l2 2 4-4" />
                    <path d="M16 15h2" />
                  </svg>
                </div>
                <h3>See the catch composition before you shoot.</h3>
                <p>
                  Predict species mix in the mark before the net&apos;s wet. Track quota uptake in real time
                  across your fleet, with smart alerts that keep you clear of choke species and the
                  discard ban &mdash; without throttling effort.
                </p>
                <div className="pill-row">
                  <span className="pill">ERS sync</span>
                  <span className="pill">Choke alerts</span>
                  <span className="pill">Fleet view</span>
                </div>
                <div className="card-foot">
                  <a href="#" className="btn-link">
                    Learn more
                    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M2 6h8M7 3l3 3-3 3" />
                    </svg>
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ============ HOW IT WORKS ============ */}
        <section id="how">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <span className="eyebrow reveal">How it works</span>
                <h2 className="reveal delay-1" style={{ marginTop: 18 }}>Four steps. One day to install.</h2>
              </div>
              <p className="lead reveal delay-2">
                We don&apos;t replace anything on your bridge. We sit alongside it, listen, and feed the
                skipper one screen of clear recommendations &mdash; and the office one view of the whole fleet.
              </p>
            </div>

            <div className="steps reveal">
              <div className="step">
                <span className="step-num">STEP 01</span>
                <div className="step-bar" />
                <h3>Install the gateway</h3>
                <p>A small fan-less data gateway goes in the bridge electronics rack. Power and Ethernet. About four hours alongside, no dry-docking.</p>
              </div>
              <div className="step">
                <span className="step-num">STEP 02</span>
                <div className="step-bar" style={{ opacity: 0.7 }} />
                <h3>Connect what&apos;s already there</h3>
                <p>It pulls from your Simrad/Furuno sonar, echosounder, RSW sensors, ERS logbook and GPS plotter — read-only, NMEA-2000 and standard marine protocols.</p>
              </div>
              <div className="step">
                <span className="step-num">STEP 03</span>
                <div className="step-bar" style={{ opacity: 0.5 }} />
                <h3>Train on your history</h3>
                <p>The model learns from every tow your vessel has ever logged — sonar signatures, hauls, grades, prices. Your data, your model, your edge.</p>
              </div>
              <div className="step">
                <span className="step-num">STEP 04</span>
                <div className="step-bar" style={{ opacity: 0.35 }} />
                <h3>Bridge &amp; office, in sync</h3>
                <p>Skipper sees recommendations on a single bridge screen. Owner ashore sees fleet-wide marks, quota, fuel-per-tonne and quality &mdash; live.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ============ DATA SECTION ============ */}
        <section id="data" style={{ paddingTop: 24 }}>
          <div className="wrap">
            <div className="sec-head">
              <div>
                <span className="eyebrow reveal">The data you already have</span>
                <h2 className="reveal delay-1" style={{ marginTop: 18 }}>No new hardware. No replacing what works.</h2>
              </div>
              <p className="lead reveal delay-2">
                Your bridge already produces everything we need. We add free, public oceanographic data
                on top &mdash; Copernicus, ECMWF, NOAA &mdash; and a model trained on your own hauls.
              </p>
            </div>

            <div className="data">
              <div>
                <div className="data-list reveal">
                  <div className="data-item">
                    <span className="k">Sonar</span>
                    <span className="v">Simrad SU90 / SX90</span>
                    <span className="s">200 kHz · multibeam</span>
                  </div>
                  <div className="data-item">
                    <span className="k">Echosounder</span>
                    <span className="v">Furuno FCV / Simrad ES80</span>
                    <span className="s">38 / 70 / 200 kHz</span>
                  </div>
                  <div className="data-item">
                    <span className="k">RSW Tanks</span>
                    <span className="v">Per-tank temp + flow</span>
                    <span className="s">−1.0 → +0.5 °C, 1 Hz</span>
                  </div>
                  <div className="data-item">
                    <span className="k">Logbook</span>
                    <span className="v">ERS / e-logbook</span>
                    <span className="s">Haul, species, grade</span>
                  </div>
                  <div className="data-item">
                    <span className="k">Plotter</span>
                    <span className="v">GPS track history</span>
                    <span className="s">10+ yrs of tows</span>
                  </div>
                  <div className="data-item">
                    <span className="k">Oceanography</span>
                    <span className="v">Copernicus + ECMWF</span>
                    <span className="s">SST · Chl-a · currents</span>
                  </div>
                </div>
                <p className="data-note">All vessel data stays on your gateway and your tenant. Nothing is shared between owners — not your tows, your prices, or your spots.</p>
              </div>

              <div className="column reveal delay-1" aria-label="Water column visualisation showing identified pelagic schools">
                <div className="column-head">
                  <span>Water column · Tow 142</span>
                  <span style={{ color: "var(--cyan)" }}>● live</span>
                </div>
                <div className="column-body" id="columnBody">
                  <div className="depth-line" style={{ top: "12%" }} /><div className="depth-label" style={{ top: "12%" }}>40 m</div>
                  <div className="depth-line" style={{ top: "30%" }} /><div className="depth-label" style={{ top: "30%" }}>90 m</div>
                  <div className="depth-line" style={{ top: "55%" }} /><div className="depth-label" style={{ top: "55%" }}>150 m</div>
                  <div className="depth-line" style={{ top: "78%" }} /><div className="depth-label" style={{ top: "78%" }}>220 m</div>
                  <div className="depth-line" style={{ top: "94%" }} /><div className="depth-label" style={{ top: "94%" }}>280 m</div>

                  <div className="mark-school" style={{ left: "14%", top: "38%", width: 120, height: 60, opacity: 0.95 }} />
                  <div className="mark-school" style={{ left: "48%", top: "60%", width: 170, height: 74, opacity: 0.85, background: "radial-gradient(circle, #7FECFF 0%, rgba(127,236,255,0) 70%)" }} />
                  <div className="mark-school" style={{ left: "78%", top: "34%", width: 60, height: 34, opacity: 0.55, background: "radial-gradient(circle, #E9B46A 0%, rgba(233,180,106,0) 70%)" }} />

                  <div className="mark-tag" style={{ left: "18%", top: "20%" }}><span className="dot" style={{ background: "var(--cyan)" }} />Mackerel · 42 t · 0.91</div>
                  <div className="mark-tag" style={{ left: "50%", top: "46%" }}><span className="dot" style={{ background: "var(--cyan-2)" }} />Herring · 28 t · 0.84</div>
                  <div className="mark-tag" style={{ left: "68%", top: "22%" }}><span className="dot" style={{ background: "var(--amber)" }} />Mixed bait · skip</div>
                </div>
                <div className="legend">
                  <span><i style={{ background: "var(--cyan)" }} />Target species</span>
                  <span><i style={{ background: "var(--cyan-2)" }} />Secondary</span>
                  <span><i style={{ background: "var(--amber)" }} />Avoid</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ PILOT ============ */}
        <section id="pilot">
          <div className="wrap">
            <div className="pilot reveal">
              <div>
                <span className="pilot-tag">Killybegs Pilot · Q3 2026</span>
                <h2>Six months. Free install. Walk away if it doesn&apos;t deliver.</h2>
                <p style={{ marginTop: 18, fontSize: 16, maxWidth: "54ch", color: "var(--fg-2)" }}>
                  We&apos;re taking on a small group of KFO vessels for a six-month pilot. We agree the success
                  metrics together &mdash; catch value per tow, fuel per tonne landed, quality grade at landing.
                  If we don&apos;t move them, you don&apos;t pay.
                </p>
                <ul>
                  <li>
                    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 10l4 4 8-9" /></svg>
                    Free gateway, free install, free training for skipper and mate.
                  </li>
                  <li>
                    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 10l4 4 8-9" /></svg>
                    Agreed success metrics, signed before season opens.
                  </li>
                  <li>
                    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 10l4 4 8-9" /></svg>
                    Your data stays on your tenant. Always. We get aggregate, anonymised signals only with written consent.
                  </li>
                  <li>
                    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 10l4 4 8-9" /></svg>
                    BIM and EMFAF support pathways already mapped for eligible vessels.
                  </li>
                </ul>
                <div style={{ marginTop: 30, display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <a href="#" className="btn btn-primary" data-open-modal="">
                    Apply for the pilot
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
                  </a>
                  <a href="#contact" className="btn btn-ghost">Talk to the founder</a>
                </div>
              </div>

              <aside className="pilot-card" aria-label="Pilot programme summary">
                <span className="label">Pilot terms · summary</span>
                <div className="big">€0<span style={{ fontSize: 14, color: "var(--fg-3)", fontFamily: "var(--mono)", marginLeft: 8, letterSpacing: "0.04em" }}>UPFRONT</span></div>
                <hr />
                <div className="row"><span>Duration</span><span className="v">6 months</span></div>
                <div className="row"><span>Vessels</span><span className="v">Up to 6 KFO</span></div>
                <div className="row"><span>Install time</span><span className="v">~ 4 hrs alongside</span></div>
                <div className="row"><span>Hardware</span><span className="v">1× gateway, supplied</span></div>
                <div className="row"><span>Exit</span><span className="v">30 days notice</span></div>
                <hr />
                <p style={{ fontSize: 13, color: "var(--fg-3)", lineHeight: 1.55, margin: 0 }}>
                  Pilot opens for applications mid-2026. We expect the first vessels operational
                  in time for the autumn mackerel season.
                </p>
              </aside>
            </div>
          </div>
        </section>

        {/* ============ FOUNDER / WHY US ============ */}
        <section id="why-us">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <span className="eyebrow reveal">Why Killybegs · why us</span>
                <h2 className="reveal delay-1" style={{ marginTop: 18 }}>Built with the fleet,<br />not sold to it.</h2>
              </div>
              <p className="lead reveal delay-2">
                MidWater is based in Killybegs because that&apos;s where it has to be. The fleet, the factories,
                the auction floor and the engineers are all inside a five-mile radius. We sit through tows
                and we sit through quota meetings.
              </p>
            </div>

            <div className="founder">
              <div className="founder-photo reveal" aria-label="Founder photo placeholder">
                <span>Founder · on the bridge · placeholder</span>
              </div>
              <div className="reveal delay-1">
                <blockquote>
                  &ldquo;The skippers I grew up around can read a sonar screen better than any model
                  I&apos;ve ever trained. Our job isn&apos;t to replace that judgement &mdash; it&apos;s to give it the
                  ten years of data the screen never showed them.&rdquo;
                </blockquote>
                <cite>Founder &middot; MidWater &middot; Killybegs</cite>
                <p style={{ marginTop: 32, color: "var(--fg-2)", fontSize: 15.5, lineHeight: 1.65, maxWidth: "48ch" }}>
                  We don&apos;t have a Silicon Valley office. We have a unit on the harbour road, two engineers
                  on permanent rotation through partner vessels, and a rule: every feature ships only after
                  a working skipper has used it on a real tow.
                </p>
              </div>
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
                The questions every owner and skipper asks us in the first ten minutes. If yours isn&apos;t
                here, ring us &mdash; we prefer the phone.
              </p>
            </div>

            <div className="faq-list reveal">
              <details className="faq" open>
                <summary>
                  Will this work with my existing sonar and electronics?
                  <span className="ico" aria-hidden="true"><svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 3v10M3 8h10" /></svg></span>
                </summary>
                <div className="answer">
                  Yes. We&apos;ve built MidWater around the gear that&apos;s actually in the Killybegs fleet —
                  Simrad SU90 / SX90, Furuno FCV / FSV, Simrad ES80, Olex, MaxSea TimeZero, ERS logbooks
                  and standard NMEA-2000 sensor buses. We read your existing feeds; we don&apos;t replace them.
                  If you have something unusual, we&apos;ll come aboard and look at it.
                </div>
              </details>
              <details className="faq">
                <summary>
                  Who owns my data &mdash; and is it shared with anyone?
                  <span className="ico" aria-hidden="true"><svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 3v10M3 8h10" /></svg></span>
                </summary>
                <div className="answer">
                  You do, fully. Your data lives on your gateway and in a tenant ring-fenced to your
                  vessel(s). No tow, position, price or grade is ever shown to another owner. We can train
                  a vessel-specific model on your hauls, and only on your hauls. Aggregate signals across
                  the fleet are opt-in, anonymised, and require written consent.
                </div>
              </details>
              <details className="faq">
                <summary>
                  What does it cost?
                  <span className="ico" aria-hidden="true"><svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 3v10M3 8h10" /></svg></span>
                </summary>
                <div className="answer">
                  The pilot is free for the six months. After that, MidWater is a per-vessel annual
                  subscription scaled to fleet size, with a meaningful discount for KFO members in the
                  first cohort. We&apos;ll only quote a number after we&apos;ve seen your operation — pricing is
                  set against the value moved, not a generic SaaS tier.
                </div>
              </details>
              <details className="faq">
                <summary>
                  How long does install take?
                  <span className="ico" aria-hidden="true"><svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 3v10M3 8h10" /></svg></span>
                </summary>
                <div className="answer">
                  Roughly four hours alongside in Killybegs. Power, Ethernet to the existing bridge
                  network, taps to the sonar feeds, sea trial on the next steam. We do not require
                  dry-docking and we plan around your sailing schedule.
                </div>
              </details>
              <details className="faq">
                <summary>
                  Is this funded or grant-eligible?
                  <span className="ico" aria-hidden="true"><svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 3v10M3 8h10" /></svg></span>
                </summary>
                <div className="answer">
                  For Irish vessels, MidWater fits inside several BIM (Bord Iascaigh Mhara) digitalisation
                  and decarbonisation supports, and is designed to be EMFAF-eligible at the EU level. We
                  can walk you through the application with our partners and have prepared paperwork
                  templates for the most common pathways. For UK, Icelandic and Norwegian vessels we work
                  with the equivalent national supports.
                </div>
              </details>
              <details className="faq">
                <summary>
                  What about connectivity offshore?
                  <span className="ico" aria-hidden="true"><svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 3v10M3 8h10" /></svg></span>
                </summary>
                <div className="answer">
                  Everything that matters runs locally on the gateway, offline. Recommendations on the
                  bridge do not need a satellite link. When you&apos;re in Starlink, VSAT or shore-side range,
                  the gateway syncs aggregated data, model updates and the ashore fleet view. If the link
                  drops, the bridge keeps fishing.
                </div>
              </details>
            </div>
          </div>
        </section>

        {/* ============ FINAL CTA ============ */}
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
              <span className="eyebrow" style={{ position: "relative" }}>A 30-minute call &middot; on the harbour road or on a video call</span>
              <h2 style={{ marginTop: 22, position: "relative" }}>Ready to see what your sonar&apos;s been telling you all along?</h2>
              <p style={{ position: "relative" }}>
                Book a demo with the founder. Bring a recent tow log if you have one — we&apos;ll show you what
                MidWater would have flagged, in your own waters, on your own marks.
              </p>
              <div className="ctas" style={{ position: "relative" }}>
                <a href="#" className="btn btn-primary" data-open-modal="">
                  Book a demo
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
                </a>
                <a href="mailto:hello@midwater.ai" className="btn btn-ghost">hello@midwater.ai</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ============ FOOTER ============ */}
      <footer id="about">
        <div className="wrap">
          <div className="foot">
            <div>
              <a href="#top" className="logo" style={{ marginBottom: 14 }}>
                <svg className="logo-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                  <circle cx="16" cy="16" r="14" stroke="#3FE0FF" strokeWidth="1.2" opacity=".35" />
                  <circle cx="16" cy="16" r="9" stroke="#3FE0FF" strokeWidth="1.2" opacity=".55" />
                  <circle cx="16" cy="16" r="4" stroke="#3FE0FF" strokeWidth="1.2" />
                  <circle cx="22" cy="12" r="1.6" fill="#3FE0FF" />
                </svg>
                <span>MidWater<span style={{ color: "var(--cyan)" }}>.</span>ai</span>
              </a>
              <p>Catch intelligence for pelagic trawlers. Built in Killybegs, for the fleets of the North-East Atlantic.</p>
              <div style={{ display: "flex", gap: 8, marginTop: 18 }}>
                <a className="icon-link" href="#" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8h4.56v15.5H.22V8zm7.6 0h4.37v2.12h.06c.61-1.15 2.1-2.37 4.32-2.37 4.62 0 5.47 3.04 5.47 6.99V23.5h-4.55v-7.04c0-1.68-.03-3.85-2.34-3.85-2.34 0-2.7 1.83-2.7 3.72V23.5H7.82V8z" /></svg>
                </a>
                <a className="icon-link" href="mailto:hello@midwater.ai" aria-label="Email">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 7 9-7" /></svg>
                </a>
              </div>
            </div>

            <div>
              <h5>Product</h5>
              <a href="#products">Catch Prediction</a>
              <a href="#products">Catch Quality &amp; Loss</a>
              <a href="#products">Bycatch &amp; Quota</a>
              <a href="#data">Data &amp; integrations</a>
            </div>

            <div>
              <h5>Company</h5>
              <a href="#why-us">About</a>
              <a href="#pilot">Pilot programme</a>
              <a href="#faq">FAQ</a>
              <a href="#contact">Contact</a>
            </div>

            <div>
              <h5>Visit / Write</h5>
              <p style={{ fontSize: 14, color: "var(--fg-2)", lineHeight: 1.65 }}>
                Harbour Road<br />
                Killybegs<br />
                Co. Donegal, F94 W1HP<br />
                Ireland
              </p>
              <a href="mailto:hello@midwater.ai" style={{ marginTop: 8 }}>hello@midwater.ai</a>
            </div>
          </div>

          <div className="foot-bottom">
            <span>© 2026 MidWater Technologies Ltd. · Registered in Ireland.</span>
            <span>v0.1 · Pilot edition</span>
          </div>
        </div>
      </footer>

      <Interactive />
    </>
  );
}
