import { useState } from "react";

const INITIAL_RECORDS = [
  { id: 1,  name: "Adobe Creative Cloud",  cat: "Software",    amount: -54.99,  date: "2026-02-14", risk: "low",    note: "" },
  { id: 2,  name: "Dinner – client meal",  cat: "Meals",       amount: -87.50,  date: "2026-02-13", risk: "medium", note: "Document who attended" },
  { id: 3,  name: "Sponsored post income", cat: "Income",      amount: 1200.00, date: "2026-02-12", risk: "low",    note: "" },
  { id: 4,  name: "Uber Eats – personal?", cat: "Meals",       amount: -22.40,  date: "2026-02-11", risk: "high",   note: "Looks personal — confirm?" },
  { id: 5,  name: "Ring light + tripod",   cat: "Equipment",   amount: -149.00, date: "2026-02-10", risk: "low",    note: "" },
  { id: 6,  name: "Netflix subscription",  cat: "Subscriptions", amount: -15.99, date: "2026-02-09", risk: "high",  note: "Personal streaming — not deductible" },
  { id: 7,  name: "Canva Pro",             cat: "Software",    amount: -12.99,  date: "2026-02-08", risk: "low",    note: "" },
  { id: 8,  name: "Coffee meeting",        cat: "Meals",       amount: -18.00,  date: "2026-02-07", risk: "medium", note: "Add client name for deduction" },
  { id: 9,  name: "Amazon – home items?",  cat: "Other",       amount: -64.00,  date: "2026-02-06", risk: "high",   note: "Mixed purchase — may not be deductible" },
  { id: 10, name: "Brand deal payment",    cat: "Income",      amount: 3200.00, date: "2026-02-05", risk: "low",    note: "" },
];

const CATS = ["Software", "Equipment", "Meals", "Travel", "Marketing", "Subscriptions", "Income", "Other"];
const RISK_LABELS = { low: "✅ Clean", medium: "👀 Review", high: "🚨 High Risk" };

export default function Records() {
  const [records, setRecords] = useState(INITIAL_RECORDS);
  const [filter, setFilter] = useState("all");
  const [editing, setEditing] = useState(null); // id being edited
  const [editData, setEditData] = useState({});

  const filtered = filter === "all" ? records
    : filter === "high" ? records.filter(r => r.risk === "high")
    : filter === "medium" ? records.filter(r => r.risk === "medium")
    : records.filter(r => r.risk === "low");

  const startEdit = (r) => {
    setEditing(r.id);
    setEditData({ name: r.name, cat: r.cat, amount: r.amount, date: r.date, note: r.note, risk: r.risk });
  };

  const saveEdit = (id) => {
    setRecords(records.map(r => r.id === id ? { ...r, ...editData, amount: parseFloat(editData.amount) } : r));
    setEditing(null);
  };

  const deleteRecord = (id) => setRecords(records.filter(r => r.id !== id));

  const highCount   = records.filter(r => r.risk === "high").length;
  const mediumCount = records.filter(r => r.risk === "medium").length;

  return (
    <div className="dash-page">
      <div className="dash-page-header">
        <div>
          <h1 className="dash-page-title">Records 📋</h1>
          <p className="dash-page-sub">Edit entries and review flagged expenses</p>
        </div>
      </div>

      {/* Risk summary pills */}
      <div className="records-risk-summary">
        <div className="risk-summary-card high-summary">
          <span>🚨</span>
          <div>
            <div className="risk-summary-val">{highCount}</div>
            <div className="risk-summary-label">High-risk expenses</div>
          </div>
          <button className="risk-summary-btn" onClick={() => setFilter("high")}>Review →</button>
        </div>
        <div className="risk-summary-card medium-summary">
          <span>👀</span>
          <div>
            <div className="risk-summary-val">{mediumCount}</div>
            <div className="risk-summary-label">Need clarification</div>
          </div>
          <button className="risk-summary-btn" onClick={() => setFilter("medium")}>Review →</button>
        </div>
        <div className="risk-summary-card tip-summary">
          <span>🐜</span>
          <div className="risk-summary-tip">
            High-risk items are flagged by AccountAnt AI as potentially non-deductible or missing documentation.
          </div>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="records-tabs">
        {[["all","All"], ["high","🚨 High Risk"], ["medium","👀 Review"], ["low","✅ Clean"]].map(([val, lbl]) => (
          <button
            key={val}
            className={`records-tab ${filter === val ? "active" : ""}`}
            onClick={() => setFilter(val)}
          >
            {lbl}
          </button>
        ))}
      </div>

      {/* Records table */}
      <div className="dash-card records-table-card">
        <div className="records-table-wrap">
          <table className="records-table">
            <thead>
              <tr>
                <th>Description</th>
                <th>Category</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Risk</th>
                <th>Note</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                editing === r.id ? (
                  <tr key={r.id} className="record-row editing-row">
                    <td>
                      <input className="rec-input" value={editData.name}
                        onChange={e => setEditData({...editData, name: e.target.value})} />
                    </td>
                    <td>
                      <select className="rec-input rec-select" value={editData.cat}
                        onChange={e => setEditData({...editData, cat: e.target.value})}>
                        {CATS.map(c => <option key={c}>{c}</option>)}
                      </select>
                    </td>
                    <td>
                      <input type="date" className="rec-input" value={editData.date}
                        onChange={e => setEditData({...editData, date: e.target.value})} />
                    </td>
                    <td>
                      <input type="number" step="0.01" className="rec-input" value={editData.amount}
                        onChange={e => setEditData({...editData, amount: e.target.value})} />
                    </td>
                    <td>
                      <select className="rec-input rec-select" value={editData.risk}
                        onChange={e => setEditData({...editData, risk: e.target.value})}>
                        <option value="low">✅ Clean</option>
                        <option value="medium">👀 Review</option>
                        <option value="high">🚨 High Risk</option>
                      </select>
                    </td>
                    <td>
                      <input className="rec-input" value={editData.note}
                        onChange={e => setEditData({...editData, note: e.target.value})}
                        placeholder="Add note..." />
                    </td>
                    <td className="rec-actions">
                      <button className="rec-btn save" onClick={() => saveEdit(r.id)}>Save</button>
                      <button className="rec-btn cancel" onClick={() => setEditing(null)}>✕</button>
                    </td>
                  </tr>
                ) : (
                  <tr key={r.id} className={`record-row risk-row-${r.risk}`}>
                    <td className="rec-name">{r.name}</td>
                    <td><span className="rec-cat-pill">{r.cat}</span></td>
                    <td className="rec-date">{r.date}</td>
                    <td className={`rec-amount ${r.amount > 0 ? "pos" : "neg"}`}>
                      {r.amount > 0 ? "+" : ""}${Math.abs(r.amount).toFixed(2)}
                    </td>
                    <td>
                      <span className={`risk-pill-sm ${r.risk}`}>
                        {RISK_LABELS[r.risk]}
                      </span>
                    </td>
                    <td className="rec-note">{r.note || <span className="no-note">—</span>}</td>
                    <td className="rec-actions">
                      <button className="rec-btn edit" onClick={() => startEdit(r)}>Edit</button>
                      <button className="rec-btn del" onClick={() => deleteRecord(r.id)}>🗑</button>
                    </td>
                  </tr>
                )
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}