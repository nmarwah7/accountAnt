import { useState } from "react";

const REPORTS = [
  {
    id: 1, title: "February 2026 Summary",
    desc: "Full P&L, expense breakdown, and tax estimate for February.",
    type: "Monthly", icon: "📅", size: "2.1 MB", ready: true,
  },
  {
    id: 2, title: "Q1 2026 Tax Report",
    desc: "Quarterly self-employment tax estimate with deductible breakdown.",
    type: "Quarterly", icon: "📊", size: "4.8 MB", ready: true,
  },
  {
    id: 3, title: "Expense Category Report",
    desc: "All expenses grouped by category with totals and tax flags.",
    type: "Custom", icon: "🗂️", size: "1.3 MB", ready: true,
  },
  {
    id: 4, title: "High-Risk Expenses Report",
    desc: "All flagged transactions that may not be tax deductible.",
    type: "Flagged", icon: "🚨", size: "0.8 MB", ready: true,
  },
  {
    id: 5, title: "Q2 2026 Tax Report",
    desc: "Coming in April when Q2 closes.",
    type: "Quarterly", icon: "🔒", size: "—", ready: false,
  },
];

export default function Reports() {
  const [generating, setGenerating] = useState(null);
  const [downloaded, setDownloaded] = useState(new Set());

  const handleDownload = (id) => {
    setGenerating(id);
    setTimeout(() => {
      setGenerating(null);
      setDownloaded(prev => new Set([...prev, id]));
    }, 1800);
  };

  return (
    <div className="dash-page">
      <div className="dash-page-header">
        <div>
          <h1 className="dash-page-title">Reports 📊</h1>
          <p className="dash-page-sub">Download your financial reports and tax summaries</p>
        </div>
      </div>

      {/* Summary strip */}
      <div className="reports-summary">
        {[
          { icon: "💰", val: "$4,800", lbl: "Total Income" },
          { icon: "🧾", val: "$1,240", lbl: "Total Expenses" },
          { icon: "📋", val: "$620",   lbl: "Est. Tax Due" },
          { icon: "✅", val: "84%",    lbl: "Receipts Complete" },
        ].map((s, i) => (
          <div key={i} className="report-summary-item">
            <span className="rs-icon">{s.icon}</span>
            <span className="rs-val">{s.val}</span>
            <span className="rs-lbl">{s.lbl}</span>
          </div>
        ))}
      </div>

      {/* Report cards */}
      <div className="reports-list">
        {REPORTS.map((r) => (
          <div key={r.id} className={`dash-card report-card ${!r.ready ? "report-locked" : ""}`}>
            <div className="report-icon">{r.icon}</div>
            <div className="report-info">
              <div className="report-title">{r.title}</div>
              <div className="report-desc">{r.desc}</div>
              <div className="report-meta">
                <span className="report-type-pill">{r.type}</span>
                {r.ready && <span className="report-size">{r.size} PDF</span>}
              </div>
            </div>
            <div className="report-action">
              {!r.ready ? (
                <span className="report-locked-label">Coming soon</span>
              ) : generating === r.id ? (
                <button className="btn-report-dl generating" disabled>
                  <span className="dl-spinner" />
                  Generating...
                </button>
              ) : downloaded.has(r.id) ? (
                <button className="btn-report-dl done" onClick={() => handleDownload(r.id)}>
                  ✅ Download again
                </button>
              ) : (
                <button className="btn-report-dl" onClick={() => handleDownload(r.id)}>
                  ↓ Download PDF
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Accountant share */}
      <div className="dash-card reports-share-card">
        <div className="share-ant">🐜</div>
        <div className="share-text">
          <div className="share-title">Send to your accountant</div>
          <div className="share-sub">Export a complete tax-ready package as a ZIP — formatted for your accountant or CPA.</div>
        </div>
        <button className="btn-primary share-btn">
          Export All Reports
        </button>
      </div>
    </div>
  );
}