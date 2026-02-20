import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import accountantImg from "../assets/accountant.png";

const FEATURES = [
  {
    emoji: "📸",
    title: "Snap & Log",
    desc: "Upload a receipt and accountAnt categorizes it instantly — no spreadsheets, no stress.",
    xp: "+120 XP",
    color: "card-red",
  },
  {
    emoji: "📚",
    title: "Learn As You Go",
    desc: "Every transaction comes with a mini lesson. Like Duolingo, but for your money.",
    xp: "+85 XP",
    color: "card-tan",
  },
  {
    emoji: "🏆",
    title: "Earn Badges",
    desc: "Keep your accounting streak alive. Unlock rewards and level up your finance IQ.",
    xp: "+200 XP",
    color: "card-red",
  },
  {
    emoji: "💡",
    title: "AI Insights",
    desc: "Real-time spend summaries, tax estimates, and tips — explained in plain English.",
    xp: "+150 XP",
    color: "card-tan",
  },
];

const STATS = [
  { value: "50K+", label: "Creators enrolled" },
  { value: "$2.4M", label: "Tax savings found" },
  { value: "98%", label: "Less stress reported" },
  { value: "4.9 ★", label: "App store rating" },
];

const STEPS = [
  { n: "1", emoji: "📤", title: "Connect or Upload", desc: "Link your bank or drop in receipts. accountAnt gets to work immediately." },
  { n: "2", emoji: "🐜", title: "Ant Does the Work", desc: "AI categorizes, reconciles, and builds your books — automatically." },
  { n: "3", emoji: "🎓", title: "Learn & Level Up", desc: "Each transaction teaches you something. Stack XP, earn badges, feel smart." },
];

export default function Home() {
  const navigate = useNavigate();
  const [mascotWiggle, setMascotWiggle] = useState(false);
  const [visibleIds, setVisibleIds] = useState(new Set());
  const observedRefs = useRef([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setVisibleIds((prev) => new Set([...prev, e.target.dataset.id]));
        });
      },
      { threshold: 0.15 }
    );
    observedRefs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const addRef = (id) => (el) => {
    if (el) { el.dataset.id = id; observedRefs.current.push(el); }
  };

  const isVisible = (id) => visibleIds.has(id);

  return (
    <div className="home-root">

      {/* ── Ant trail SVG across the top of page ── */}
      <div className="ant-trail-wrapper" aria-hidden="true">
        <svg className="ant-trail-svg" viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path
            id="trailPath"
            d="M-20,40 C120,10 200,70 360,38 C520,6 600,65 760,38 C920,11 1000,60 1160,35 C1320,10 1380,50 1460,40"
            fill="none"
            stroke="rgba(107,31,43,0.15)"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
          {[0, 9, 18, 27, 36, 45, 55, 65, 75].map((offset, i) => (
            <text key={i} fontSize="15" style={{ animationDelay: `${i * 0.6}s` }} className="trail-ant-char">
              <textPath href="#trailPath" startOffset={`${offset}%`}>🐜</textPath>
            </text>
          ))}
        </svg>
      </div>

      {/* ── HERO ── */}
      <section className="hero-section">
        <div className="hero-dots" aria-hidden="true" />

        <div className="hero-inner">
          {/* Left column */}
          <div className="hero-text">
            <div className="hero-pill">
              🐜 Free to start · No spreadsheets needed
            </div>

            <h1 className="hero-title">
              Your money,<br />
              <span className="title-highlight">finally</span> explained.
            </h1>

            <p className="hero-sub">
              accountAnt is the AI bookkeeper built for social media creators.
              Log expenses, learn tax basics, and actually <em>enjoy</em> your finances.
            </p>

            <div className="hero-ctas">
              <button className="btn-primary" onClick={() => navigate("/login")}>
                Start for Free 🐜
              </button>
              <button className="btn-ghost" onClick={() => navigate("/demo")}>
                See how it works →
              </button>
            </div>

            <div className="streak-row">
              <span className="streak-badge">🔥 14-day streak</span>
              <div className="streak-dots">
                {[...Array(7)].map((_, i) => (
                  <div key={i} className={`sdot ${i < 5 ? "on" : ""}`} />
                ))}
              </div>
              <span className="streak-xp">+840 XP this week</span>
            </div>
          </div>

          {/* Right column — mascot */}
          <div className="hero-mascot-col">
            <div
              className={`mascot-card ${mascotWiggle ? "wiggle" : ""}`}
              onClick={() => { setMascotWiggle(true); setTimeout(() => setMascotWiggle(false), 500); }}
            >
              <div className="mascot-lvl">LVL 42</div>
              <img src={accountantImg} alt="AccountAnt mascot" className="mascot-img" />
              <div className="mascot-speech">
                Tap me! I'm your ant advisor 👋
              </div>
              <div className="mascot-xp-bar">
                <div className="mascot-xp-fill" />
              </div>
              <div className="mascot-xp-label">2,840 / 3,000 XP to Level 43</div>
            </div>

            <div className="float-badge badge-1">📊 P&L Ready</div>
            <div className="float-badge badge-2">✅ Tax-logged</div>
            <div className="float-badge badge-3">🏅 Expert Saver</div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="stats-bar">
        {STATS.map((s, i) => (
          <div
            key={i}
            className="stat-item"
            ref={addRef(`stat-${i}`)}
            style={{
              opacity: isVisible(`stat-${i}`) ? 1 : 0,
              transform: isVisible(`stat-${i}`) ? "translateY(0)" : "translateY(16px)",
              transition: `opacity 0.5s ease ${i * 80}ms, transform 0.5s ease ${i * 80}ms`,
            }}
          >
            <div className="stat-val">{s.value}</div>
            <div className="stat-lbl">{s.label}</div>
          </div>
        ))}
      </section>

      {/* ── Colony divider ── */}
      <div className="colony-divider" aria-hidden="true">
        <div className="colony-line" />
        <span className="colony-label">🐜 The accountAnt Colony 🐜</span>
        <div className="colony-line" />
      </div>

      {/* ── FEATURES ── */}
      <section className="features-section">
        <div className="section-header">
          <h2 className="section-title">
            Everything your accountant does,<br />
            <span className="title-highlight">taught by an ant.</span>
          </h2>
          <p className="section-sub">No jargon. No judgment. Just small steps that add up.</p>
        </div>

        <div className="features-grid">
          {FEATURES.map((f, i) => (
            <div
              key={i}
              className={`feat-card ${f.color}`}
              ref={addRef(`feat-${i}`)}
              style={{
                opacity: isVisible(`feat-${i}`) ? 1 : 0,
                transform: isVisible(`feat-${i}`) ? "translateY(0) scale(1)" : "translateY(30px) scale(0.97)",
                transition: `opacity 0.55s ease ${i * 100}ms, transform 0.55s ease ${i * 100}ms`,
              }}
            >
              <div className="feat-emoji">{f.emoji}</div>
              <h3 className="feat-title">{f.title}</h3>
              <p className="feat-desc">{f.desc}</p>
              <div className="feat-xp">{f.xp}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="how-section">
        <div className="inner-ant-trail" aria-hidden="true">
          🐜 · · · · · · 🐜 · · · · · · 🐜 · · · · · · 🐜 · · · · · · 🐜 · · · · · · 🐜
        </div>

        <div className="section-header">
          <h2 className="section-title">
            Three tiny steps.<br />
            <span className="title-highlight">One giant colony.</span>
          </h2>
        </div>

        <div className="how-steps">
          {STEPS.map((step, i) => (
            <div
              key={i}
              className="how-step"
              ref={addRef(`step-${i}`)}
              style={{
                opacity: isVisible(`step-${i}`) ? 1 : 0,
                transform: isVisible(`step-${i}`) ? "translateY(0)" : "translateY(24px)",
                transition: `opacity 0.5s ease ${i * 130}ms, transform 0.5s ease ${i * 130}ms`,
              }}
            >
              <div className="step-bubble">{step.n}</div>
              <div className="step-emoji">{step.emoji}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="cta-card">
          <div className="cta-ants" aria-hidden="true">🐜🐜🐜🐜🐜</div>
          <h2 className="cta-title">Ready to join the colony?</h2>
          <p className="cta-sub">50,000+ creators already building better money habits.</p>
          <button className="btn-primary large" onClick={() => navigate("/signup")}>
            Get Started Free →
          </button>
          <div className="cta-ants flipped" aria-hidden="true">🐜🐜🐜🐜🐜</div>
        </div>
      </section>

    </div>
  );
}