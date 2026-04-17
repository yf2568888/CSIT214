import React, { useState } from "react";

// ── Simulated data ──────────────────────────────────────────────
const FLIGHTS = [
  { id: "FD101", from: "Sydney (SYD)",      to: "Singapore (SIN)", dep: "06:30", arr: "11:55", duration: "8h 25m", price: 389,  seats: 42, status: "On Time"  },
  { id: "FD203", from: "Sydney (SYD)",      to: "Tokyo (NRT)",     dep: "09:15", arr: "18:40", duration: "9h 25m", price: 520,  seats: 18, status: "On Time"  },
  { id: "FD318", from: "Melbourne (MEL)",   to: "Dubai (DXB)",     dep: "11:00", arr: "22:30", duration: "14h 30m",price: 740,  seats: 5,  status: "Delayed"  },
  { id: "FD422", from: "Brisbane (BNE)",    to: "Bali (DPS)",      dep: "13:45", arr: "18:10", duration: "6h 25m", price: 275,  seats: 61, status: "On Time"  },
  { id: "FD505", from: "Sydney (SYD)",      to: "London (LHR)",    dep: "16:20", arr: "05:05+1",duration:"22h 45m",price: 1250, seats: 9,  status: "On Time"  },
  { id: "FD611", from: "Perth (PER)",       to: "Hong Kong (HKG)", dep: "18:00", arr: "01:30+1",duration:"6h 30m", price: 460,  seats: 33, status: "On Time"  },
  { id: "FD714", from: "Adelaide (ADL)",    to: "Kuala Lumpur (KUL)",dep:"20:10",arr: "03:25+1",duration:"7h 15m",price: 310,  seats: 27, status: "Boarding"  },
  { id: "FD820", from: "Sydney (SYD)",      to: "Auckland (AKL)",  dep: "22:55", arr: "04:40+1",duration:"3h 45m",price: 195,  seats: 54, status: "On Time"  },
];

const PROMOS = [
  { tag: "SALE",        title: "Sydney to Bali",     sub: "From AUD 275", detail: "Book by 30 Apr · Travel Jun–Aug",   bg: "#0f172a", accent: "#38bdf8" },
  { tag: "NEW ROUTE",   title: "Perth to Seoul",     sub: "From AUD 590", detail: "Launching 1 Jun · Limited seats",   bg: "#1e3a8a", accent: "#818cf8" },
  { tag: "MEMBER DEAL", title: "Double Miles",       sub: "All Int'l Flights", detail: "May 1–31 · FlyDream members",  bg: "#164e63", accent: "#34d399" },
];

const DESTINATIONS = [
  { city: "Singapore",    code: "SIN", tagline: "The Garden City",       from: "AUD 389", color: "#0ea5e9" },
  { city: "Tokyo",        code: "NRT", tagline: "Land of the Rising Sun", from: "AUD 520", color: "#6366f1" },
  { city: "Bali",         code: "DPS", tagline: "Island of the Gods",    from: "AUD 275", color: "#10b981" },
  { city: "London",       code: "LHR", tagline: "The Global Capital",    from: "AUD 1,250",color: "#f59e0b" },
];

const TODAY = new Date().toISOString().split("T")[0];

// ── Main Component ───────────────────────────────────────────────
export default function HomePage({ user, onSignOut }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchFrom, setSearchFrom] = useState("");
  const [searchTo, setSearchTo]   = useState("");
  const [searchDate, setSearchDate] = useState(TODAY);
  const [passengers, setPassengers] = useState(1);
  const [tripType, setTripType] = useState("one-way");
  const [searched, setSearched] = useState(false);
  const [activeNav, setActiveNav] = useState("home");

  const handleSearch = (e) => {
    e.preventDefault();
    setSearched(true);
    setTimeout(() => {
      document.getElementById("schedule-section")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div style={s.page}>
      {/* ── Navbar ── */}
      <nav style={s.nav}>
        <div style={s.navInner}>
          {/* Logo */}
          <div style={s.logo}>
            <span style={s.logoMark}>F</span>
            <span style={s.logoText}>FlyDreamAir</span>
          </div>

          {/* Desktop nav links */}
          <div style={s.navLinks}>
            {[
              ["home",     "Home"],
              ["flights",  "Flights"],
              ["bookings", "My Bookings"],
              ["checkin",  "Check-in"],
              ["services", "Services"],
            ].map(([key, label]) => (
              <button
                key={key}
                style={{ ...s.navLink, ...(activeNav === key ? s.navLinkActive : {}) }}
                onClick={() => setActiveNav(key)}
              >
                {label}
              </button>
            ))}
          </div>

          {/* User area */}
          <div style={s.navUser}>
            <span style={s.navUserName}>Welcome, {user || "Guest"}</span>
            <button style={s.signOutBtn} onClick={onSignOut}>Sign Out</button>
          </div>

          {/* Mobile hamburger */}
          <button style={s.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
            <span style={s.bar} /><span style={s.bar} /><span style={s.bar} />
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div style={s.mobileMenu}>
            {["Home","Flights","My Bookings","Check-in","Services"].map((l) => (
              <button key={l} style={s.mobileLink} onClick={() => setMenuOpen(false)}>{l}</button>
            ))}
            <button style={s.mobileLink} onClick={onSignOut}>Sign Out</button>
          </div>
        )}
      </nav>

      {/* ── Hero ── */}
      <section style={s.hero}>
        <div style={s.heroBg} />
        <div style={s.heroContent}>
          <p style={s.heroSub}>Discover the world with</p>
          <h1 style={s.heroTitle}>FlyDreamAir</h1>
          <p style={s.heroDesc}>
            Book flights to 80+ destinations. Best fares, seamless travel.
          </p>

          {/* Search card */}
          <div style={s.searchCard}>
            {/* Trip type */}
            <div style={s.tripRow}>
              {["one-way","return","multi-city"].map((t) => (
                <label key={t} style={s.tripOption}>
                  <input
                    type="radio"
                    name="trip"
                    value={t}
                    checked={tripType === t}
                    onChange={() => setTripType(t)}
                    style={{ marginRight: 6, accentColor: "#1d4ed8" }}
                  />
                  {t.charAt(0).toUpperCase() + t.slice(1).replace("-"," ")}
                </label>
              ))}
            </div>

            <form onSubmit={handleSearch} style={s.searchForm}>
              <SearchField label="From" placeholder="City or airport" value={searchFrom} onChange={setSearchFrom} />
              <div style={s.swapCol}>
                <div style={s.swapLine} />
                <button
                  type="button"
                  style={s.swapBtn}
                  onClick={() => { const t = searchFrom; setSearchFrom(searchTo); setSearchTo(t); }}
                  title="Swap"
                >
                  ⇄
                </button>
                <div style={s.swapLine} />
              </div>
              <SearchField label="To" placeholder="City or airport" value={searchTo} onChange={setSearchTo} />
              <SearchField label="Departure" type="date" value={searchDate} onChange={setSearchDate} min={TODAY} />
              <div style={s.searchFieldWrap}>
                <label style={s.searchLabel}>Passengers</label>
                <select value={passengers} onChange={e => setPassengers(e.target.value)} style={s.searchInput}>
                  {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} Passenger{n>1?"s":""}</option>)}
                </select>
              </div>
              <button type="submit" style={s.searchBtn}>Search Flights</button>
            </form>
          </div>
        </div>
      </section>

      {/* ── Promotions ── */}
      <section style={s.section}>
        <SectionHeader title="Special Offers" sub="Limited-time deals curated for you" />
        <div style={s.promoGrid}>
          {PROMOS.map((p, i) => (
            <div key={i} style={{ ...s.promoCard, background: p.bg }}>
              <span style={{ ...s.promoTag, background: p.accent, color: "#0f172a" }}>{p.tag}</span>
              <h3 style={s.promoTitle}>{p.title}</h3>
              <p style={{ ...s.promoPrice, color: p.accent }}>{p.sub}</p>
              <p style={s.promoDetail}>{p.detail}</p>
              <button style={{ ...s.promoBtn, borderColor: p.accent, color: p.accent }}>
                View Deal
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ── Popular Destinations ── */}
      <section style={{ ...s.section, background: "#f8fafc" }}>
        <SectionHeader title="Popular Destinations" sub="Where will you fly next?" />
        <div style={s.destGrid}>
          {DESTINATIONS.map((d) => (
            <div key={d.code} style={s.destCard}>
              {/* Color block as visual stand-in */}
              <div style={{ ...s.destVisual, background: `linear-gradient(135deg, ${d.color}22, ${d.color}55)`, borderTop: `3px solid ${d.color}` }}>
                <span style={{ ...s.destCode, color: d.color }}>{d.code}</span>
              </div>
              <div style={s.destBody}>
                <h4 style={s.destCity}>{d.city}</h4>
                <p style={s.destTagline}>{d.tagline}</p>
                <div style={s.destFooter}>
                  <span style={s.destFrom}>From {d.from}</span>
                  <button style={{ ...s.destBtn, borderColor: d.color, color: d.color }}>Book</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Flight Schedule ── */}
      <section id="schedule-section" style={s.section}>
        <SectionHeader
          title="Today's Departures"
          sub={searched && (searchFrom || searchTo)
            ? `Results for ${searchFrom || "Any"} → ${searchTo || "Any"} · ${searchDate}`
            : "Live departure board — all times local"}
        />
        <div style={s.tableWrap}>
          <table style={s.table}>
            <thead>
              <tr style={s.thead}>
                {["Flight","From","To","Departure","Arrival","Duration","Price (AUD)","Seats","Status",""].map((h) => (
                  <th key={h} style={s.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FLIGHTS.map((f, i) => (
                <tr key={f.id} style={{ ...s.tr, background: i % 2 === 0 ? "#fff" : "#f8fafc" }}>
                  <td style={{ ...s.td, ...s.tdBold }}>{f.id}</td>
                  <td style={s.td}>{f.from}</td>
                  <td style={s.td}>{f.to}</td>
                  <td style={{ ...s.td, ...s.tdBold }}>{f.dep}</td>
                  <td style={s.td}>{f.arr}</td>
                  <td style={{ ...s.td, color: "#64748b" }}>{f.duration}</td>
                  <td style={{ ...s.td, ...s.tdBold }}>${f.price}</td>
                  <td style={s.td}>
                    <span style={{ ...s.seatBadge, background: f.seats <= 10 ? "#fef3c7" : "#f0fdf4", color: f.seats <= 10 ? "#92400e" : "#166534" }}>
                      {f.seats} left
                    </span>
                  </td>
                  <td style={s.td}>
                    <span style={{ ...s.statusBadge, ...statusStyle(f.status) }}>
                      {f.status}
                    </span>
                  </td>
                  <td style={s.td}>
                    <button style={s.bookBtn}>Book</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Why FlyDreamAir ── */}
      <section style={{ ...s.section, background: "#f8fafc" }}>
        <SectionHeader title="Why FlyDreamAir" sub="A better way to travel" />
        <div style={s.featGrid}>
          {[
            { title: "Best Price Guarantee",   desc: "We match any lower fare you find within 24 hours of booking." },
            { title: "Flexible Booking",        desc: "Change or cancel your flight up to 2 hours before departure." },
            { title: "In-Flight Dining",        desc: "Curated menus with international and local cuisine options." },
            { title: "Seat Selection",          desc: "Choose your preferred seat during booking at no extra charge." },
            { title: "Loyalty Program",         desc: "Earn FlyMiles on every flight and redeem for free tickets." },
            { title: "24/7 Support",            desc: "Our customer team is available around the clock via chat or phone." },
          ].map((f) => (
            <div key={f.title} style={s.featCard}>
              <div style={s.featDot} />
              <h4 style={s.featTitle}>{f.title}</h4>
              <p style={s.featDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={s.footer}>
        <div style={s.footerInner}>
          <div style={s.footerBrand}>
            <span style={s.footerLogo}>FlyDreamAir</span>
            <p style={s.footerTagline}>Safe · Comfortable · Reliable</p>
          </div>
          <div style={s.footerLinks}>
            {[
              ["Company",  ["About Us","Careers","Press","Sustainability"]],
              ["Support",  ["Help Centre","Contact Us","Accessibility","Refunds"]],
              ["Travel",   ["Flight Status","Baggage","Travel Insurance","Visa Guide"]],
              ["Legal",    ["Privacy Policy","Terms of Service","Cookie Policy"]],
            ].map(([group, links]) => (
              <div key={group} style={s.footerGroup}>
                <h5 style={s.footerGroupTitle}>{group}</h5>
                {links.map((l) => <p key={l} style={s.footerLink}>{l}</p>)}
              </div>
            ))}
          </div>
        </div>
        <div style={s.footerBottom}>
          <span>© 2026 FlyDreamAir Pty Ltd. All rights reserved.</span>
          <span style={{ marginLeft: 24 }}>ABN 12 345 678 901</span>
        </div>
      </footer>
    </div>
  );
}

// ── Helpers ─────────────────────────────────────────────────────
function SearchField({ label, placeholder, value, onChange, type = "text", min }) {
  return (
    <div style={s.searchFieldWrap}>
      <label style={s.searchLabel}>{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        min={min}
        onChange={(e) => onChange(e.target.value)}
        style={s.searchInput}
      />
    </div>
  );
}

function SectionHeader({ title, sub }) {
  return (
    <div style={s.sectionHeader}>
      <h2 style={s.sectionTitle}>{title}</h2>
      <p style={s.sectionSub}>{sub}</p>
    </div>
  );
}

function statusStyle(status) {
  switch (status) {
    case "On Time":  return { background: "#dcfce7", color: "#166534" };
    case "Delayed":  return { background: "#fef3c7", color: "#92400e" };
    case "Boarding": return { background: "#dbeafe", color: "#1e40af" };
    default:         return { background: "#f3f4f6", color: "#374151" };
  }
}

// ── Styles ───────────────────────────────────────────────────────
const s = {
  page: { fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#fff", minHeight: "100vh", color: "#111827" },

  // Navbar
  nav: { position: "sticky", top: 0, zIndex: 100, background: "#fff", borderBottom: "1px solid #e5e7eb", boxShadow: "0 1px 8px rgba(0,0,0,0.06)" },
  navInner: { maxWidth: 1200, margin: "0 auto", padding: "0 24px", height: 60, display: "flex", alignItems: "center", gap: 0 },
  logo: { display: "flex", alignItems: "center", gap: 8, marginRight: 36, textDecoration: "none" },
  logoMark: { width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg,#1d4ed8,#0ea5e9)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 900, fontSize: 16 },
  logoText: { fontSize: 18, fontWeight: 800, color: "#1d4ed8", letterSpacing: "-0.5px" },
  navLinks: { display: "flex", gap: 2, flex: 1 },
  navLink: { padding: "6px 14px", background: "none", border: "none", fontSize: 14, fontWeight: 500, color: "#374151", cursor: "pointer", borderRadius: 6, transition: "background 0.15s, color 0.15s" },
  navLinkActive: { color: "#1d4ed8", background: "#eff6ff", fontWeight: 600 },
  navUser: { display: "flex", alignItems: "center", gap: 12 },
  navUserName: { fontSize: 13, color: "#64748b", whiteSpace: "nowrap" },
  signOutBtn: { padding: "6px 14px", background: "none", border: "1.5px solid #e5e7eb", borderRadius: 8, fontSize: 13, fontWeight: 600, color: "#374151", cursor: "pointer" },
  hamburger: { display: "none", flexDirection: "column", gap: 4, background: "none", border: "none", cursor: "pointer", padding: 6, marginLeft: "auto" },
  bar: { display: "block", width: 22, height: 2, background: "#374151", borderRadius: 2 },
  mobileMenu: { borderTop: "1px solid #f1f5f9", padding: "8px 16px", display: "flex", flexDirection: "column", gap: 2 },
  mobileLink: { padding: "10px 8px", background: "none", border: "none", fontSize: 14, textAlign: "left", cursor: "pointer", color: "#374151", fontWeight: 500 },

  // Hero
  hero: { position: "relative", minHeight: 540, display: "flex", alignItems: "center", overflow: "hidden" },
  heroBg: { position: "absolute", inset: 0, background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #0369a1 100%)", zIndex: 0 },
  heroContent: { position: "relative", zIndex: 1, width: "100%", maxWidth: 1200, margin: "0 auto", padding: "48px 24px" },
  heroSub: { color: "rgba(255,255,255,0.7)", fontSize: 14, letterSpacing: "2px", textTransform: "uppercase", margin: "0 0 8px" },
  heroTitle: { color: "#fff", fontSize: "clamp(32px,5vw,52px)", fontWeight: 900, margin: "0 0 12px", letterSpacing: "-1px", lineHeight: 1.1 },
  heroDesc: { color: "rgba(255,255,255,0.75)", fontSize: 16, margin: "0 0 32px" },

  // Search card
  searchCard: { background: "#fff", borderRadius: 16, padding: "24px", boxShadow: "0 8px 32px rgba(0,0,0,0.2)", maxWidth: 900 },
  tripRow: { display: "flex", gap: 24, marginBottom: 16, fontSize: 14, color: "#374151", flexWrap: "wrap" },
  tripOption: { display: "flex", alignItems: "center", cursor: "pointer", fontWeight: 500 },
  searchForm: { display: "grid", gridTemplateColumns: "1fr 36px 1fr 1fr 1fr auto", gap: 12, alignItems: "end" },
  searchFieldWrap: { display: "flex", flexDirection: "column", gap: 4 },
  searchLabel: { fontSize: 11, fontWeight: 700, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.5px" },
  searchInput: { padding: "10px 12px", border: "1.5px solid #e5e7eb", borderRadius: 8, fontSize: 14, color: "#111827", outline: "none", width: "100%", boxSizing: "border-box", background: "#fafafa" },
  swapCol: { display: "flex", flexDirection: "column", alignItems: "center", paddingBottom: 2 },
  swapLine: { flex: 1, width: 1, background: "#e5e7eb" },
  swapBtn: { background: "#eff6ff", border: "1.5px solid #bfdbfe", borderRadius: "50%", width: 28, height: 28, cursor: "pointer", fontSize: 14, color: "#1d4ed8", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", padding: 0 },
  searchBtn: { padding: "10px 24px", background: "linear-gradient(90deg,#1d4ed8,#0ea5e9)", color: "#fff", border: "none", borderRadius: 8, fontSize: 14, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap", boxShadow: "0 4px 12px rgba(29,78,216,0.35)", letterSpacing: "0.3px" },

  // Section base
  section: { padding: "56px 24px", maxWidth: 1200, margin: "0 auto", width: "100%", boxSizing: "border-box" },
  sectionHeader: { marginBottom: 32, textAlign: "center" },
  sectionTitle: { fontSize: "clamp(22px,3vw,30px)", fontWeight: 800, color: "#0f172a", margin: "0 0 8px" },
  sectionSub: { fontSize: 15, color: "#64748b", margin: 0 },

  // Promos
  promoGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 20 },
  promoCard: { borderRadius: 16, padding: "28px 24px", position: "relative", overflow: "hidden" },
  promoTag: { display: "inline-block", padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 800, letterSpacing: "0.8px", marginBottom: 14, textTransform: "uppercase" },
  promoTitle: { fontSize: 22, fontWeight: 800, color: "#fff", margin: "0 0 6px" },
  promoPrice: { fontSize: 18, fontWeight: 700, margin: "0 0 6px" },
  promoDetail: { fontSize: 13, color: "rgba(255,255,255,0.6)", margin: "0 0 20px" },
  promoBtn: { background: "transparent", border: "1.5px solid", borderRadius: 8, padding: "8px 18px", fontSize: 13, fontWeight: 700, cursor: "pointer", letterSpacing: "0.3px" },

  // Destinations
  destGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 20 },
  destCard: { border: "1px solid #e5e7eb", borderRadius: 14, overflow: "hidden", transition: "box-shadow 0.2s" },
  destVisual: { height: 100, display: "flex", alignItems: "center", justifyContent: "center" },
  destCode: { fontSize: 32, fontWeight: 900, letterSpacing: "-1px" },
  destBody: { padding: "16px" },
  destCity: { fontSize: 18, fontWeight: 700, color: "#0f172a", margin: "0 0 4px" },
  destTagline: { fontSize: 13, color: "#64748b", margin: "0 0 14px" },
  destFooter: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  destFrom: { fontSize: 13, fontWeight: 700, color: "#374151" },
  destBtn: { background: "transparent", border: "1.5px solid", borderRadius: 7, padding: "5px 14px", fontSize: 12, fontWeight: 700, cursor: "pointer" },

  // Table
  tableWrap: { overflowX: "auto", borderRadius: 12, border: "1px solid #e5e7eb", boxShadow: "0 1px 8px rgba(0,0,0,0.04)" },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 13 },
  thead: { background: "#f1f5f9" },
  th: { padding: "12px 14px", textAlign: "left", fontWeight: 700, color: "#374151", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.5px", whiteSpace: "nowrap", borderBottom: "1px solid #e5e7eb" },
  tr: { borderBottom: "1px solid #f1f5f9", transition: "background 0.15s" },
  td: { padding: "13px 14px", color: "#374151", whiteSpace: "nowrap" },
  tdBold: { fontWeight: 600, color: "#111827" },
  seatBadge: { display: "inline-block", padding: "2px 8px", borderRadius: 20, fontSize: 12, fontWeight: 600 },
  statusBadge: { display: "inline-block", padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600 },
  bookBtn: { padding: "6px 16px", background: "linear-gradient(90deg,#1d4ed8,#0ea5e9)", color: "#fff", border: "none", borderRadius: 7, fontSize: 12, fontWeight: 700, cursor: "pointer" },

  // Features
  featGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 20 },
  featCard: { background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: "24px", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" },
  featDot: { width: 8, height: 8, borderRadius: "50%", background: "linear-gradient(135deg,#1d4ed8,#0ea5e9)", marginBottom: 14 },
  featTitle: { fontSize: 15, fontWeight: 700, color: "#0f172a", margin: "0 0 8px" },
  featDesc: { fontSize: 13, color: "#64748b", margin: 0, lineHeight: 1.6 },

  // Footer
  footer: { background: "#0f172a", color: "rgba(255,255,255,0.7)", padding: "48px 24px 24px" },
  footerInner: { maxWidth: 1200, margin: "0 auto", display: "flex", gap: 48, flexWrap: "wrap" },
  footerBrand: { flex: "0 0 180px" },
  footerLogo: { fontSize: 20, fontWeight: 900, color: "#fff", display: "block", marginBottom: 8 },
  footerTagline: { fontSize: 12, color: "rgba(255,255,255,0.45)", margin: 0 },
  footerLinks: { flex: 1, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))", gap: 24 },
  footerGroup: {},
  footerGroupTitle: { fontSize: 12, fontWeight: 700, color: "#fff", textTransform: "uppercase", letterSpacing: "0.8px", margin: "0 0 12px" },
  footerLink: { fontSize: 13, margin: "0 0 8px", cursor: "pointer", color: "rgba(255,255,255,0.55)" },
  footerBottom: { maxWidth: 1200, margin: "32px auto 0", paddingTop: 20, borderTop: "1px solid rgba(255,255,255,0.1)", fontSize: 12, color: "rgba(255,255,255,0.35)", display: "flex", flexWrap: "wrap", gap: 8 },
};
