import { useState } from "react";

const RECENT = [
  { id: 1, name: "Adobe Creative Cloud",  cat: "Software",    amount: -54.99,  date: "Feb 14", risk: "low",    icon: "💻" },
  { id: 2, name: "Dinner – client meal",  cat: "Meals",       amount: -87.50,  date: "Feb 13", risk: "medium", icon: "🍽️" },
  { id: 3, name: "Sponsored post payout", cat: "Income",      amount: 1200.00, date: "Feb 12", risk: "low",    icon: "💰" },
  { id: 4, name: "Uber Eats – personal?", cat: "Meals",       amount: -22.40,  date: "Feb 11", risk: "high",   icon: "🚨" },
  { id: 5, name: "Ring light + tripod",   cat: "Equipment",   amount: -149.00, date: "Feb 10", risk: "low",    icon: "📸" },
];

const TIPS = [
  "Equipment used 50%+ for work is fully deductible 🎉",
  "Keep receipts for any meal over $25 to claim it",
  "Track your home-office square footage for the deduction",
  "Subscriptions used for content creation are 100% deductible",
];

export default function Overview({ setPage }) {
  const [tipIdx, setTipIdx] = useState(0);

  return (
    <div className="dash-page">
      {/* Header */}
      <div className="dash-page-header">
        <div>
          <h1 className="dash-page-title">Good morning, Creator </h1>
          <p className="dash-page-sub">Here's your financial colony for February 2026</p>
        </div>
        <button className="btn-primary" onClick={() => setPage("upload")}>
          + Log Expense
        </button>
      </div>

      {/* Stats row */}
      <div className="overview-stats">
        {[
          { label: "Income",       value: "$4,800",  sub: "this month",    color: "stat-green", icon: "💰" },
          { label: "Expenses",     value: "$1,240",  sub: "logged so far", color: "stat-red",   icon: "🧾" },
          { label: "Est. Tax Due", value: "$620",    sub: "Q1 estimate",   color: "stat-warn",  icon: "📋" },
          { label: "XP Earned",    value: "2,840",   sub: "this month",    color: "stat-xp",    icon: "⭐" },
        ].map((s, i) => (
          <div key={i} className={`overview-stat-card ${s.color}`}>
            <div className="ostat-icon">{s.icon}</div>
            <div className="ostat-val">{s.value}</div>
            <div className="ostat-label">{s.label}</div>
            <div className="ostat-sub">{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="overview-grid">
        {/* Recent transactions */}
        <div className="dash-card overview-recent">
          <div className="dash-card-header">
            <h2 className="dash-card-title">Recent Transactions</h2>
            <button className="dash-card-link" onClick={() => setPage("records")}>View all →</button>
          </div>
          <div className="recent-list">
            {RECENT.map((tx) => (
              <div key={tx.id} className="recent-row">
                <div className="recent-icon">{tx.icon}</div>
                <div className="recent-info">
                  <div className="recent-name">{tx.name}</div>
                  <div className="recent-cat">{tx.cat} · {tx.date}</div>
                </div>
                <div className="recent-right">
                  <div className={`recent-amount ${tx.amount > 0 ? "positive" : ""}`}>
                    {tx.amount > 0 ? "+" : ""}${Math.abs(tx.amount).toFixed(2)}
                  </div>
                  {tx.risk === "high" && <span className="risk-pill high">⚠️ Review</span>}
                  {tx.risk === "medium" && <span className="risk-pill medium">👀 Check</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="overview-right-col">
          {/* Ant tip card */}
          <div className="dash-card tip-card">
            <div className="tip-ant">🐜</div>
            <div className="tip-label">ANT TIP</div>
            <p className="tip-text">{TIPS[tipIdx]}</p>
            <button
              className="tip-next"
              onClick={() => setTipIdx((tipIdx + 1) % TIPS.length)}
            >
              Next tip →
            </button>
          </div>

          {/* Tax health */}
          <div className="dash-card tax-health-card">
            <h2 className="dash-card-title">Tax Health</h2>
            <div className="tax-bar-row">
              <span>Receipts logged</span><span className="tax-pct">84%</span>
            </div>
            <div className="tax-bar"><div className="tax-bar-fill" style={{ width: "84%" }} /></div>
            <div className="tax-bar-row" style={{ marginTop: "0.75rem" }}>
              <span>Categories complete</span><span className="tax-pct">92%</span>
            </div>
            <div className="tax-bar"><div className="tax-bar-fill green" style={{ width: "92%" }} /></div>

            <div className="tax-alert">
              <span>🚨</span>
              <span>3 high-risk expenses need review</span>
              <button className="tax-alert-btn" onClick={() => setPage && setPage("records")}>Fix →</button>
            </div>
          </div>

          {/* WhatsApp shortcut */}
          <div className="dash-card wa-shortcut-card">
            <div className="wa-shortcut-icon">💬</div>
            <div>
              <div className="wa-shortcut-title">Log on the go</div>
              <div className="wa-shortcut-sub">Send receipts via WhatsApp</div>
            </div>
            <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="wa-shortcut-btn">
              Open
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}