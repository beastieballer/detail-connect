"use client";
import { useState, useEffect, useRef } from "react";

const ACCENT = "#FF6B2C";
const ACCENT_DARK = "#E55A1B";
const BG_DARK = "#0A0A0F";
const BG_CARD = "#14141F";
const BG_ELEVATED = "#1C1C2A";
const TEXT_PRIMARY = "#F5F5F7";
const TEXT_SECONDARY = "#8E8E9A";
const BORDER = "#2A2A3A";
const SUCCESS = "#34D399";
const GOLD = "#F59E0B";

const PROVIDERS = [
  { id: 1, name: "Prestige Auto Spa", rating: 4.9, reviews: 312, price: "$$", location: "Silver Spring, MD", distance: "2.1 mi", specialties: ["Ceramic Coating", "Paint Correction", "Interior Deep Clean"], image: "🏆", available: true, topRated: true },
  { id: 2, name: "DMV Detail Kings", rating: 4.8, reviews: 248, price: "$$", location: "Bethesda, MD", distance: "4.3 mi", specialties: ["Full Detail", "Engine Bay", "Headlight Restore"], image: "👑", available: true, topRated: true },
  { id: 3, name: "Crystal Clear Detailing", rating: 4.7, reviews: 189, price: "$", location: "College Park, MD", distance: "6.8 mi", specialties: ["Wash & Wax", "Interior Detail", "Odor Removal"], image: "✨", available: true, topRated: false },
  { id: 4, name: "Elite Shine Studios", rating: 4.9, reviews: 156, price: "$$$", location: "Arlington, VA", distance: "8.2 mi", specialties: ["PPF Install", "Ceramic Pro", "Luxury Detailing"], image: "💎", available: false, topRated: true },
  { id: 5, name: "Fresh Finish Mobile", rating: 4.6, reviews: 203, price: "$", location: "Hyattsville, MD", distance: "3.5 mi", specialties: ["Mobile Detail", "Fleet Washing", "Quick Wash"], image: "🚐", available: true, topRated: false },
  { id: 6, name: "Nova Detail Co.", rating: 4.8, reviews: 178, price: "$$", location: "Tysons, VA", distance: "12.1 mi", specialties: ["Full Correction", "Coating", "Leather Repair"], image: "⚡", available: true, topRated: false },
];

const SERVICES = [
  { name: "Exterior Wash", icon: "🧽", price: "$35-65", time: "45 min" },
  { name: "Interior Detail", icon: "🪑", price: "$75-150", time: "1.5 hrs" },
  { name: "Full Detail", icon: "🚗", price: "$150-300", time: "3-4 hrs" },
  { name: "Ceramic Coating", icon: "🛡️", price: "$500-1500", time: "1-2 days" },
  { name: "Paint Correction", icon: "🎨", price: "$300-800", time: "4-8 hrs" },
  { name: "PPF Install", icon: "📦", price: "$1000-5000", time: "2-3 days" },
  { name: "Engine Detail", icon: "⚙️", price: "$75-150", time: "1 hr" },
  { name: "Headlight Restore", icon: "💡", price: "$50-100", time: "30 min" },
];

const FEED_POSTS = [
  { id: 1, provider: "Prestige Auto Spa", type: "before_after", vehicle: "2024 BMW M4", service: "Paint Correction + Ceramic", likes: 847, comments: 63, duration: "0:28", thumbnail: "🖤➡️✨" },
  { id: 2, provider: "DMV Detail Kings", type: "process", vehicle: "Tesla Model S", service: "Full Interior Restoration", likes: 1203, comments: 89, duration: "0:15", thumbnail: "🧹➡️🪑" },
  { id: 3, provider: "Elite Shine Studios", type: "before_after", vehicle: "Porsche 911 GT3", service: "PPF + Ceramic Pro", likes: 2341, comments: 156, duration: "0:32", thumbnail: "🏎️➡️💎" },
  { id: 4, provider: "Crystal Clear Detailing", type: "process", vehicle: "Honda Accord", service: "Smoke Odor Removal", likes: 567, comments: 42, duration: "0:22", thumbnail: "💨➡️🌿" },
  { id: 5, provider: "Fresh Finish Mobile", type: "before_after", vehicle: "Ford F-150", service: "Fleet Detail", likes: 389, comments: 28, duration: "0:18", thumbnail: "🛻➡️✨" },
];

const TABS = [
  { id: "home", label: "Home", icon: "⌂" },
  { id: "search", label: "Search", icon: "⊕" },
  { id: "feed", label: "Feed", icon: "▶" },
  { id: "referrals", label: "Earn", icon: "◈" },
  { id: "profile", label: "Profile", icon: "◉" },
];

function AnimatedCounter({ target, prefix = "", suffix = "" }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = Math.ceil(target / 40);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(start);
    }, 30);
    return () => clearInterval(timer);
  }, [target]);
  return <span>{prefix}{count.toLocaleString()}{suffix}</span>;
}

function StarRating({ rating }) {
  return (
    <span style={{ color: GOLD, fontSize: 12, letterSpacing: 1 }}>
      {"★".repeat(Math.floor(rating))}
      {rating % 1 >= 0.5 ? "½" : ""}
      <span style={{ color: TEXT_SECONDARY, marginLeft: 4, fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>{rating}</span>
    </span>
  );
}

function HomeTab({ setActiveTab, setSelectedProvider, setBookingService }) {
  return (
    <div style={{ paddingBottom: 100 }}>
      {/* Hero */}
      <div style={{
        background: `linear-gradient(135deg, ${BG_DARK} 0%, #1a0f08 50%, ${BG_DARK} 100%)`,
        padding: "32px 20px 24px",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: -60, right: -60, width: 200, height: 200,
          background: `radial-gradient(circle, ${ACCENT}15 0%, transparent 70%)`,
          borderRadius: "50%",
        }} />
        <p style={{ color: ACCENT, fontSize: 11, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 3, textTransform: "uppercase", margin: 0, marginBottom: 8 }}>
          DMV's #1 Detail Platform
        </p>
        <h1 style={{
          fontFamily: "'Playfair Display', serif", fontSize: 32, fontWeight: 700,
          color: TEXT_PRIMARY, margin: 0, lineHeight: 1.15,
        }}>
          Premium Detail,<br />
          <span style={{ color: ACCENT }}>Zero Hassle.</span>
        </h1>
        <p style={{ color: TEXT_SECONDARY, fontSize: 14, margin: "12px 0 20px", fontFamily: "'DM Sans', sans-serif", lineHeight: 1.5 }}>
          Book vetted detailers in DC, MD & VA. Compare prices, read reviews, book instantly.
        </p>
        <button onClick={() => setActiveTab("search")} style={{
          background: ACCENT, color: "#fff", border: "none", borderRadius: 12,
          padding: "14px 28px", fontSize: 15, fontWeight: 600, cursor: "pointer",
          fontFamily: "'DM Sans', sans-serif", boxShadow: `0 8px 24px ${ACCENT}40`,
        }}>
          Find a Detailer →
        </button>
      </div>

      {/* Quick Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, padding: "20px 16px" }}>
        {[
          { label: "Active Detailers", value: 47 },
          { label: "Jobs Completed", value: 3280 },
          { label: "Avg Rating", value: 4.8, prefix: "", suffix: "★" },
        ].map((s, i) => (
          <div key={i} style={{
            background: BG_CARD, borderRadius: 12, padding: "16px 12px", textAlign: "center",
            border: `1px solid ${BORDER}`,
          }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: TEXT_PRIMARY, fontFamily: "'DM Sans', sans-serif" }}>
              <AnimatedCounter target={s.value} prefix={s.prefix} suffix={s.suffix} />
            </div>
            <div style={{ fontSize: 11, color: TEXT_SECONDARY, marginTop: 4, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 0.5 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Services Grid */}
      <div style={{ padding: "8px 16px 16px" }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: TEXT_PRIMARY, margin: "0 0 14px" }}>Services</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10 }}>
          {SERVICES.map((s, i) => (
            <button key={i} onClick={() => { setBookingService(s.name); setActiveTab("search"); }} style={{
              background: BG_CARD, border: `1px solid ${BORDER}`, borderRadius: 12,
              padding: "14px 6px 10px", cursor: "pointer", textAlign: "center",
              transition: "border-color 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = ACCENT}
              onMouseLeave={e => e.currentTarget.style.borderColor = BORDER}
            >
              <div style={{ fontSize: 24 }}>{s.icon}</div>
              <div style={{ fontSize: 10, color: TEXT_PRIMARY, marginTop: 6, fontFamily: "'DM Sans', sans-serif", fontWeight: 500, lineHeight: 1.3 }}>{s.name}</div>
              <div style={{ fontSize: 9, color: TEXT_SECONDARY, marginTop: 3, fontFamily: "'JetBrains Mono', monospace" }}>{s.price}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Top Rated */}
      <div style={{ padding: "8px 16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: TEXT_PRIMARY, margin: 0 }}>Top Rated Near You</h2>
          <button onClick={() => setActiveTab("search")} style={{ background: "none", border: "none", color: ACCENT, fontSize: 13, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>See All</button>
        </div>
        {PROVIDERS.filter(p => p.topRated).map(p => (
          <div key={p.id} onClick={() => setSelectedProvider(p)} style={{
            background: BG_CARD, borderRadius: 14, padding: 16, marginBottom: 12,
            border: `1px solid ${BORDER}`, cursor: "pointer", transition: "transform 0.2s",
          }}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
            onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{
                width: 48, height: 48, borderRadius: 12, background: `${ACCENT}15`,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24,
              }}>{p.image}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ color: TEXT_PRIMARY, fontWeight: 600, fontSize: 15, fontFamily: "'DM Sans', sans-serif" }}>{p.name}</span>
                  {p.topRated && <span style={{ background: `${GOLD}20`, color: GOLD, fontSize: 9, padding: "2px 6px", borderRadius: 4, fontFamily: "'JetBrains Mono', monospace" }}>TOP RATED</span>}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
                  <StarRating rating={p.rating} />
                  <span style={{ color: TEXT_SECONDARY, fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>({p.reviews})</span>
                  <span style={{ color: TEXT_SECONDARY, fontSize: 12 }}>·</span>
                  <span style={{ color: TEXT_SECONDARY, fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>{p.distance}</span>
                </div>
              </div>
              <div style={{
                background: p.available ? `${SUCCESS}15` : `${TEXT_SECONDARY}15`,
                color: p.available ? SUCCESS : TEXT_SECONDARY,
                fontSize: 10, padding: "4px 8px", borderRadius: 6,
                fontFamily: "'JetBrains Mono', monospace",
              }}>
                {p.available ? "OPEN" : "BOOKED"}
              </div>
            </div>
            <div style={{ display: "flex", gap: 6, marginTop: 12, flexWrap: "wrap" }}>
              {p.specialties.map((s, i) => (
                <span key={i} style={{
                  background: BG_ELEVATED, color: TEXT_SECONDARY, fontSize: 11,
                  padding: "4px 10px", borderRadius: 20, fontFamily: "'DM Sans', sans-serif",
                }}>{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Referral CTA */}
      <div style={{ padding: "8px 16px 16px" }}>
        <div style={{
          background: `linear-gradient(135deg, #1a0f08 0%, ${BG_CARD} 100%)`,
          borderRadius: 16, padding: 20, border: `1px solid ${ACCENT}30`,
          position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", top: -20, right: -20, fontSize: 64, opacity: 0.1 }}>💰</div>
          <p style={{ color: ACCENT, fontSize: 11, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 2, margin: "0 0 6px" }}>REFERRAL PROGRAM</p>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: TEXT_PRIMARY, margin: "0 0 8px" }}>
            Earn on Every Detail
          </h3>
          <p style={{ color: TEXT_SECONDARY, fontSize: 13, margin: "0 0 16px", fontFamily: "'DM Sans', sans-serif", lineHeight: 1.5 }}>
            Share your link, earn 5% of every booking your referrals make. Top hustlers earn $2K+/month.
          </p>
          <button onClick={() => setActiveTab("referrals")} style={{
            background: ACCENT, color: "#fff", border: "none", borderRadius: 10,
            padding: "12px 24px", fontSize: 14, fontWeight: 600, cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif",
          }}>
            Start Earning →
          </button>
        </div>
      </div>
    </div>
  );
}

function SearchTab({ bookingService, setSelectedProvider }) {
  const [search, setSearch] = useState("");
  const [filterService, setFilterService] = useState(bookingService || "");
  const [sortBy, setSortBy] = useState("distance");

  let filtered = PROVIDERS.filter(p => {
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase());
    const matchService = !filterService || p.specialties.some(s => s.toLowerCase().includes(filterService.toLowerCase()));
    return matchSearch && matchService;
  });

  if (sortBy === "rating") filtered.sort((a, b) => b.rating - a.rating);
  else if (sortBy === "price") filtered.sort((a, b) => a.price.length - b.price.length);
  else filtered.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));

  return (
    <div style={{ paddingBottom: 100 }}>
      <div style={{ padding: "24px 16px 12px" }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: TEXT_PRIMARY, margin: "0 0 16px" }}>Find Detailers</h2>
        <input
          type="text" placeholder="Search by name or location..."
          value={search} onChange={e => setSearch(e.target.value)}
          style={{
            width: "100%", boxSizing: "border-box", background: BG_CARD, border: `1px solid ${BORDER}`,
            borderRadius: 12, padding: "14px 16px", color: TEXT_PRIMARY, fontSize: 14,
            fontFamily: "'DM Sans', sans-serif", outline: "none",
          }}
        />
        <div style={{ display: "flex", gap: 8, marginTop: 12, overflowX: "auto" }}>
          {["All", "Full Detail", "Ceramic", "Interior", "Mobile", "PPF"].map(s => (
            <button key={s} onClick={() => setFilterService(s === "All" ? "" : s)} style={{
              background: (s === "All" && !filterService) || filterService.toLowerCase() === s.toLowerCase() ? ACCENT : BG_CARD,
              color: (s === "All" && !filterService) || filterService.toLowerCase() === s.toLowerCase() ? "#fff" : TEXT_SECONDARY,
              border: `1px solid ${(s === "All" && !filterService) || filterService.toLowerCase() === s.toLowerCase() ? ACCENT : BORDER}`,
              borderRadius: 20, padding: "8px 16px", fontSize: 12, cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif", whiteSpace: "nowrap",
            }}>{s}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
          {[{ k: "distance", l: "Nearest" }, { k: "rating", l: "Top Rated" }, { k: "price", l: "Price" }].map(s => (
            <button key={s.k} onClick={() => setSortBy(s.k)} style={{
              background: "none", border: "none", color: sortBy === s.k ? ACCENT : TEXT_SECONDARY,
              fontSize: 12, cursor: "pointer", fontFamily: "'JetBrains Mono', monospace",
              borderBottom: sortBy === s.k ? `2px solid ${ACCENT}` : "2px solid transparent",
              padding: "4px 2px",
            }}>{s.l}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: "0 16px" }}>
        {filtered.map(p => (
          <div key={p.id} onClick={() => setSelectedProvider(p)} style={{
            background: BG_CARD, borderRadius: 14, padding: 16, marginBottom: 12,
            border: `1px solid ${BORDER}`, cursor: "pointer",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{
                width: 52, height: 52, borderRadius: 12, background: `${ACCENT}12`,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26,
              }}>{p.image}</div>
              <div style={{ flex: 1 }}>
                <div style={{ color: TEXT_PRIMARY, fontWeight: 600, fontSize: 15, fontFamily: "'DM Sans', sans-serif" }}>{p.name}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 3 }}>
                  <StarRating rating={p.rating} />
                  <span style={{ color: TEXT_SECONDARY, fontSize: 12 }}>· {p.reviews} reviews</span>
                </div>
                <div style={{ color: TEXT_SECONDARY, fontSize: 12, marginTop: 3, fontFamily: "'DM Sans', sans-serif" }}>
                  📍 {p.location} · {p.distance} · {p.price}
                </div>
              </div>
              <div style={{
                background: p.available ? `${SUCCESS}15` : `${TEXT_SECONDARY}15`,
                color: p.available ? SUCCESS : TEXT_SECONDARY,
                fontSize: 9, padding: "3px 7px", borderRadius: 5,
                fontFamily: "'JetBrains Mono', monospace",
              }}>
                {p.available ? "OPEN" : "BOOKED"}
              </div>
            </div>
            <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
              {p.specialties.map((s, i) => (
                <span key={i} style={{
                  background: BG_ELEVATED, color: TEXT_SECONDARY, fontSize: 10,
                  padding: "3px 8px", borderRadius: 16, fontFamily: "'DM Sans', sans-serif",
                }}>{s}</span>
              ))}
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: 40, color: TEXT_SECONDARY, fontFamily: "'DM Sans', sans-serif" }}>
            No detailers match your search. Try broadening your filters.
          </div>
        )}
      </div>
    </div>
  );
}

function ProviderDetail({ provider, onBack }) {
  const [selectedService, setSelectedService] = useState(null);
  const [bookingStep, setBookingStep] = useState(0);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  const dates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() + i + 1);
    return { day: d.toLocaleDateString("en-US", { weekday: "short" }), date: d.getDate(), full: d.toLocaleDateString() };
  });
  const times = ["9:00 AM", "10:30 AM", "12:00 PM", "1:30 PM", "3:00 PM", "4:30 PM"];

  return (
    <div style={{ paddingBottom: 100 }}>
      <button onClick={onBack} style={{
        background: "none", border: "none", color: ACCENT, fontSize: 14,
        padding: "16px", cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
      }}>← Back</button>

      <div style={{ padding: "0 16px" }}>
        <div style={{
          background: `linear-gradient(135deg, ${ACCENT}10, ${BG_CARD})`,
          borderRadius: 16, padding: 24, border: `1px solid ${BORDER}`,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 64, height: 64, borderRadius: 16, background: `${ACCENT}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32 }}>{provider.image}</div>
            <div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: TEXT_PRIMARY, margin: 0 }}>{provider.name}</h2>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4 }}>
                <StarRating rating={provider.rating} />
                <span style={{ color: TEXT_SECONDARY, fontSize: 13 }}>({provider.reviews} reviews)</span>
              </div>
              <div style={{ color: TEXT_SECONDARY, fontSize: 13, marginTop: 4, fontFamily: "'DM Sans', sans-serif" }}>📍 {provider.location} · {provider.distance}</div>
            </div>
          </div>
        </div>

        {/* Services */}
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: TEXT_PRIMARY, margin: "24px 0 12px" }}>Select a Service</h3>
        {SERVICES.slice(0, 5).map((s, i) => (
          <div key={i} onClick={() => { setSelectedService(s); setBookingStep(1); }} style={{
            background: selectedService?.name === s.name ? `${ACCENT}15` : BG_CARD,
            border: `1px solid ${selectedService?.name === s.name ? ACCENT : BORDER}`,
            borderRadius: 12, padding: 14, marginBottom: 8, cursor: "pointer",
            display: "flex", justifyContent: "space-between", alignItems: "center",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 20 }}>{s.icon}</span>
              <div>
                <div style={{ color: TEXT_PRIMARY, fontWeight: 500, fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>{s.name}</div>
                <div style={{ color: TEXT_SECONDARY, fontSize: 11, fontFamily: "'JetBrains Mono', monospace" }}>{s.time}</div>
              </div>
            </div>
            <div style={{ color: ACCENT, fontWeight: 600, fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>{s.price}</div>
          </div>
        ))}

        {/* Date/Time Picker */}
        {bookingStep >= 1 && (
          <>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: TEXT_PRIMARY, margin: "24px 0 12px" }}>Pick a Date</h3>
            <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 8 }}>
              {dates.map((d, i) => (
                <button key={i} onClick={() => { setSelectedDate(d); setBookingStep(2); }} style={{
                  background: selectedDate?.full === d.full ? ACCENT : BG_CARD,
                  color: selectedDate?.full === d.full ? "#fff" : TEXT_PRIMARY,
                  border: `1px solid ${selectedDate?.full === d.full ? ACCENT : BORDER}`,
                  borderRadius: 12, padding: "12px 16px", cursor: "pointer", textAlign: "center",
                  minWidth: 60, fontFamily: "'DM Sans', sans-serif",
                }}>
                  <div style={{ fontSize: 11, opacity: 0.7 }}>{d.day}</div>
                  <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>{d.date}</div>
                </button>
              ))}
            </div>
          </>
        )}

        {bookingStep >= 2 && (
          <>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: TEXT_PRIMARY, margin: "20px 0 12px" }}>Pick a Time</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
              {times.map((t, i) => (
                <button key={i} onClick={() => { setSelectedTime(t); setBookingStep(3); }} style={{
                  background: selectedTime === t ? ACCENT : BG_CARD,
                  color: selectedTime === t ? "#fff" : TEXT_SECONDARY,
                  border: `1px solid ${selectedTime === t ? ACCENT : BORDER}`,
                  borderRadius: 10, padding: "10px 8px", fontSize: 13, cursor: "pointer",
                  fontFamily: "'JetBrains Mono', monospace",
                }}>{t}</button>
              ))}
            </div>
          </>
        )}

        {bookingStep >= 3 && (
          <div style={{
            background: `linear-gradient(135deg, #1a0f08, ${BG_CARD})`,
            borderRadius: 16, padding: 20, marginTop: 20,
            border: `1px solid ${ACCENT}30`,
          }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: TEXT_PRIMARY, margin: "0 0 12px" }}>Booking Summary</h3>
            <div style={{ fontSize: 13, color: TEXT_SECONDARY, fontFamily: "'DM Sans', sans-serif", lineHeight: 2 }}>
              <div><strong style={{ color: TEXT_PRIMARY }}>Provider:</strong> {provider.name}</div>
              <div><strong style={{ color: TEXT_PRIMARY }}>Service:</strong> {selectedService?.name}</div>
              <div><strong style={{ color: TEXT_PRIMARY }}>Date:</strong> {selectedDate?.full}</div>
              <div><strong style={{ color: TEXT_PRIMARY }}>Time:</strong> {selectedTime}</div>
              <div><strong style={{ color: TEXT_PRIMARY }}>Est. Price:</strong> {selectedService?.price}</div>
            </div>
            <button style={{
              background: ACCENT, color: "#fff", border: "none", borderRadius: 12,
              padding: "14px 0", fontSize: 15, fontWeight: 600, cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif", width: "100%", marginTop: 16,
              boxShadow: `0 8px 24px ${ACCENT}40`,
            }}>
              Confirm Booking
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function FeedTab() {
  const [liked, setLiked] = useState({});
  return (
    <div style={{ paddingBottom: 100 }}>
      <div style={{ padding: "24px 16px 12px" }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: TEXT_PRIMARY, margin: 0 }}>Detail Feed</h2>
        <p style={{ color: TEXT_SECONDARY, fontSize: 13, marginTop: 4, fontFamily: "'DM Sans', sans-serif" }}>Before & after transformations from local pros</p>
      </div>
      <div style={{ display: "flex", gap: 8, padding: "0 16px 16px", overflowX: "auto" }}>
        {["🔥 Trending", "✨ Before/After", "🎬 Process", "🏆 Top Rated"].map((t, i) => (
          <button key={i} style={{
            background: i === 0 ? ACCENT : BG_CARD, color: i === 0 ? "#fff" : TEXT_SECONDARY,
            border: `1px solid ${i === 0 ? ACCENT : BORDER}`, borderRadius: 20,
            padding: "8px 16px", fontSize: 12, cursor: "pointer", whiteSpace: "nowrap",
            fontFamily: "'DM Sans', sans-serif",
          }}>{t}</button>
        ))}
      </div>
      {FEED_POSTS.map(post => (
        <div key={post.id} style={{ marginBottom: 16, padding: "0 16px" }}>
          <div style={{
            background: BG_CARD, borderRadius: 16, overflow: "hidden",
            border: `1px solid ${BORDER}`,
          }}>
            {/* Video Thumbnail */}
            <div style={{
              background: `linear-gradient(135deg, ${BG_ELEVATED}, #1a1520)`,
              height: 220, display: "flex", alignItems: "center", justifyContent: "center",
              position: "relative",
            }}>
              <div style={{ fontSize: 48, letterSpacing: 8 }}>{post.thumbnail}</div>
              <div style={{
                position: "absolute", bottom: 12, right: 12, background: "rgba(0,0,0,0.7)",
                color: "#fff", padding: "4px 10px", borderRadius: 6, fontSize: 12,
                fontFamily: "'JetBrains Mono', monospace",
              }}>{post.duration}</div>
              <div style={{
                position: "absolute", top: 12, left: 12, background: `${ACCENT}CC`,
                color: "#fff", padding: "3px 8px", borderRadius: 6, fontSize: 10,
                fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase",
              }}>{post.type === "before_after" ? "Before & After" : "Process"}</div>
              <div style={{
                position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
                width: 56, height: 56, borderRadius: "50%", background: `${ACCENT}DD`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 20, color: "#fff", cursor: "pointer",
                boxShadow: `0 4px 20px ${ACCENT}50`,
              }}>▶</div>
            </div>
            <div style={{ padding: 14 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={{ color: TEXT_PRIMARY, fontWeight: 600, fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>{post.provider}</div>
                  <div style={{ color: TEXT_SECONDARY, fontSize: 12, marginTop: 2, fontFamily: "'DM Sans', sans-serif" }}>{post.vehicle} · {post.service}</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 20, marginTop: 12 }}>
                <button onClick={() => setLiked(prev => ({ ...prev, [post.id]: !prev[post.id] }))} style={{
                  background: "none", border: "none", color: liked[post.id] ? "#EF4444" : TEXT_SECONDARY,
                  fontSize: 13, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                  display: "flex", alignItems: "center", gap: 4,
                }}>
                  {liked[post.id] ? "❤️" : "🤍"} {post.likes + (liked[post.id] ? 1 : 0)}
                </button>
                <span style={{ color: TEXT_SECONDARY, fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>💬 {post.comments}</span>
                <span style={{ color: TEXT_SECONDARY, fontSize: 13, fontFamily: "'DM Sans', sans-serif", cursor: "pointer" }}>↗ Share</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ReferralsTab() {
  const [copied, setCopied] = useState(false);
  const refCode = "ALEX-DC2026";
  const refLink = `detailconnect.app/r/${refCode}`;

  return (
    <div style={{ paddingBottom: 100 }}>
      <div style={{ padding: "24px 16px 16px" }}>
        <p style={{ color: ACCENT, fontSize: 11, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 3, margin: "0 0 4px" }}>REFERRAL PROGRAM</p>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, color: TEXT_PRIMARY, margin: "0 0 8px" }}>Earn While You Share</h2>
        <p style={{ color: TEXT_SECONDARY, fontSize: 14, fontFamily: "'DM Sans', sans-serif", lineHeight: 1.5, margin: 0 }}>
          Every person you refer who books a detail earns you 5% of the sale. Commissions are paid weekly via direct deposit.
        </p>
      </div>

      {/* Earnings Dashboard */}
      <div style={{ padding: "0 16px" }}>
        <div style={{
          background: `linear-gradient(135deg, #1a0f08, ${BG_CARD})`,
          borderRadius: 16, padding: 20, border: `1px solid ${ACCENT}30`,
          marginBottom: 16,
        }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <div style={{ color: TEXT_SECONDARY, fontSize: 11, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1 }}>THIS MONTH</div>
              <div style={{ color: ACCENT, fontSize: 32, fontWeight: 700, fontFamily: "'DM Sans', sans-serif", marginTop: 4 }}>
                <AnimatedCounter target={342} prefix="$" />
              </div>
            </div>
            <div>
              <div style={{ color: TEXT_SECONDARY, fontSize: 11, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1 }}>ALL TIME</div>
              <div style={{ color: TEXT_PRIMARY, fontSize: 32, fontWeight: 700, fontFamily: "'DM Sans', sans-serif", marginTop: 4 }}>
                <AnimatedCounter target={2847} prefix="$" />
              </div>
            </div>
            <div>
              <div style={{ color: TEXT_SECONDARY, fontSize: 11, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1 }}>REFERRALS</div>
              <div style={{ color: TEXT_PRIMARY, fontSize: 24, fontWeight: 700, fontFamily: "'DM Sans', sans-serif", marginTop: 4 }}>
                <AnimatedCounter target={38} />
              </div>
            </div>
            <div>
              <div style={{ color: TEXT_SECONDARY, fontSize: 11, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1 }}>CONVERSION</div>
              <div style={{ color: SUCCESS, fontSize: 24, fontWeight: 700, fontFamily: "'DM Sans', sans-serif", marginTop: 4 }}>
                <AnimatedCounter target={23} suffix="%" />
              </div>
            </div>
          </div>
        </div>

        {/* Referral Link */}
        <div style={{
          background: BG_CARD, borderRadius: 14, padding: 16,
          border: `1px solid ${BORDER}`, marginBottom: 16,
        }}>
          <div style={{ color: TEXT_SECONDARY, fontSize: 11, fontFamily: "'JetBrains Mono', monospace", marginBottom: 8 }}>YOUR REFERRAL LINK</div>
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{
              flex: 1, background: BG_ELEVATED, borderRadius: 10, padding: "12px 14px",
              color: ACCENT, fontSize: 13, fontFamily: "'JetBrains Mono', monospace",
              overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
            }}>{refLink}</div>
            <button onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 2000); }} style={{
              background: copied ? SUCCESS : ACCENT, color: "#fff", border: "none",
              borderRadius: 10, padding: "12px 20px", fontSize: 13, cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif", fontWeight: 600, transition: "background 0.2s",
            }}>{copied ? "Copied!" : "Copy"}</button>
          </div>
        </div>

        {/* Share Options */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
          {[
            { icon: "💬", label: "Text", color: "#34D399" },
            { icon: "📸", label: "Instagram", color: "#E1306C" },
            { icon: "🎵", label: "TikTok", color: "#fff" },
            { icon: "📘", label: "Facebook", color: "#1877F2" },
          ].map((s, i) => (
            <button key={i} style={{
              background: BG_CARD, border: `1px solid ${BORDER}`, borderRadius: 12,
              padding: "14px 8px", cursor: "pointer", textAlign: "center",
            }}>
              <div style={{ fontSize: 24 }}>{s.icon}</div>
              <div style={{ color: TEXT_SECONDARY, fontSize: 10, marginTop: 6, fontFamily: "'DM Sans', sans-serif" }}>{s.label}</div>
            </button>
          ))}
        </div>

        {/* Commission Tiers */}
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: TEXT_PRIMARY, margin: "0 0 12px" }}>Commission Tiers</h3>
        {[
          { tier: "Starter", range: "0-10 referrals", pct: "5%", active: false },
          { tier: "Hustler", range: "11-50 referrals", pct: "7%", active: true },
          { tier: "Ambassador", range: "51-100 referrals", pct: "10%", active: false },
          { tier: "Partner", range: "100+ referrals", pct: "12% + bonuses", active: false },
        ].map((t, i) => (
          <div key={i} style={{
            background: t.active ? `${ACCENT}10` : BG_CARD,
            border: `1px solid ${t.active ? ACCENT : BORDER}`,
            borderRadius: 12, padding: 14, marginBottom: 8,
            display: "flex", justifyContent: "space-between", alignItems: "center",
          }}>
            <div>
              <div style={{ color: t.active ? ACCENT : TEXT_PRIMARY, fontWeight: 600, fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>
                {t.tier} {t.active && "← You"}
              </div>
              <div style={{ color: TEXT_SECONDARY, fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>{t.range}</div>
            </div>
            <div style={{
              color: t.active ? ACCENT : TEXT_PRIMARY, fontWeight: 700, fontSize: 18,
              fontFamily: "'DM Sans', sans-serif",
            }}>{t.pct}</div>
          </div>
        ))}

        {/* Recent Activity */}
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: TEXT_PRIMARY, margin: "20px 0 12px" }}>Recent Activity</h3>
        {[
          { name: "Marcus T.", action: "Booked Full Detail", earned: "$12.50", time: "2h ago" },
          { name: "Janelle W.", action: "Signed Up", earned: "—", time: "5h ago" },
          { name: "Devon R.", action: "Booked Ceramic Coating", earned: "$45.00", time: "1d ago" },
          { name: "Ashley M.", action: "Booked Interior Detail", earned: "$6.25", time: "2d ago" },
        ].map((a, i) => (
          <div key={i} style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "12px 0", borderBottom: `1px solid ${BORDER}`,
          }}>
            <div>
              <div style={{ color: TEXT_PRIMARY, fontSize: 14, fontFamily: "'DM Sans', sans-serif", fontWeight: 500 }}>{a.name}</div>
              <div style={{ color: TEXT_SECONDARY, fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>{a.action} · {a.time}</div>
            </div>
            <div style={{ color: a.earned === "—" ? TEXT_SECONDARY : SUCCESS, fontWeight: 600, fontSize: 14, fontFamily: "'JetBrains Mono', monospace" }}>{a.earned}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProfileTab() {
  return (
    <div style={{ paddingBottom: 100, padding: "24px 16px" }}>
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{
          width: 80, height: 80, borderRadius: "50%", background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT_DARK})`,
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36,
          margin: "0 auto 12px", boxShadow: `0 8px 24px ${ACCENT}30`,
        }}>A</div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: TEXT_PRIMARY, margin: "0 0 4px" }}>Alex</h2>
        <p style={{ color: TEXT_SECONDARY, fontSize: 13, fontFamily: "'DM Sans', sans-serif", margin: 0 }}>Silver Spring, MD · Member since 2026</p>
      </div>

      {[
        { icon: "📋", label: "My Bookings", badge: "3" },
        { icon: "🚗", label: "My Vehicles" },
        { icon: "💳", label: "Payment Methods" },
        { icon: "📍", label: "Saved Addresses" },
        { icon: "🔔", label: "Notifications" },
        { icon: "💰", label: "Referral Dashboard" },
        { icon: "⭐", label: "My Reviews" },
        { icon: "⚙️", label: "Settings" },
        { icon: "❓", label: "Help & Support" },
      ].map((item, i) => (
        <div key={i} style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "14px 0", borderBottom: `1px solid ${BORDER}`, cursor: "pointer",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 20 }}>{item.icon}</span>
            <span style={{ color: TEXT_PRIMARY, fontSize: 15, fontFamily: "'DM Sans', sans-serif" }}>{item.label}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {item.badge && <span style={{ background: ACCENT, color: "#fff", fontSize: 11, padding: "2px 8px", borderRadius: 10, fontFamily: "'JetBrains Mono', monospace" }}>{item.badge}</span>}
            <span style={{ color: TEXT_SECONDARY }}>›</span>
          </div>
        </div>
      ))}

      <div style={{
        background: BG_CARD, borderRadius: 14, padding: 16, marginTop: 24,
        border: `1px solid ${BORDER}`, textAlign: "center",
      }}>
        <div style={{ color: TEXT_SECONDARY, fontSize: 12, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1 }}>PROVIDER?</div>
        <div style={{ color: TEXT_PRIMARY, fontSize: 15, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, marginTop: 6 }}>List Your Detailing Business</div>
        <p style={{ color: TEXT_SECONDARY, fontSize: 12, fontFamily: "'DM Sans', sans-serif", margin: "6px 0 12px" }}>Reach thousands of customers in the DMV. Apply to join our vetted network.</p>
        <button style={{
          background: ACCENT, color: "#fff", border: "none", borderRadius: 10,
          padding: "10px 24px", fontSize: 13, cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 600,
        }}>Apply Now</button>
      </div>
    </div>
  );
}

export default function DetailConnect() {
  const [activeTab, setActiveTab] = useState("home");
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [bookingService, setBookingService] = useState("");

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  if (selectedProvider) {
    return (
      <div style={{
        maxWidth: 430, margin: "0 auto", background: BG_DARK, minHeight: "100vh",
        fontFamily: "'DM Sans', sans-serif", position: "relative",
      }}>
        <ProviderDetail provider={selectedProvider} onBack={() => setSelectedProvider(null)} />
      </div>
    );
  }

  return (
    <div style={{
      maxWidth: 430, margin: "0 auto", background: BG_DARK, minHeight: "100vh",
      fontFamily: "'DM Sans', sans-serif", position: "relative",
    }}>
      {/* Content */}
      {activeTab === "home" && <HomeTab setActiveTab={setActiveTab} setSelectedProvider={setSelectedProvider} setBookingService={setBookingService} />}
      {activeTab === "search" && <SearchTab bookingService={bookingService} setSelectedProvider={setSelectedProvider} />}
      {activeTab === "feed" && <FeedTab />}
      {activeTab === "referrals" && <ReferralsTab />}
      {activeTab === "profile" && <ProfileTab />}

      {/* Bottom Nav */}
      <div style={{
        position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: "100%", maxWidth: 430,
        background: `${BG_DARK}F0`, backdropFilter: "blur(20px)",
        borderTop: `1px solid ${BORDER}`, display: "flex",
        padding: "8px 0 20px", zIndex: 100,
      }}>
        {TABS.map(tab => (
          <button key={tab.id} onClick={() => { setActiveTab(tab.id); setBookingService(""); }} style={{
            flex: 1, background: "none", border: "none", cursor: "pointer",
            display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
            padding: "6px 0",
          }}>
            <span style={{
              fontSize: 20, color: activeTab === tab.id ? ACCENT : TEXT_SECONDARY,
              transition: "color 0.2s",
            }}>{tab.icon}</span>
            <span style={{
              fontSize: 10, color: activeTab === tab.id ? ACCENT : TEXT_SECONDARY,
              fontFamily: "'DM Sans', sans-serif", fontWeight: activeTab === tab.id ? 600 : 400,
            }}>{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
