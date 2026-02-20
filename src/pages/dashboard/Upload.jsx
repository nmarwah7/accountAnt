import { useState } from "react";

const CATS = ["Software", "Equipment", "Meals", "Travel", "Marketing", "Subscriptions", "Other"];

export default function Upload() {
  const [drag, setDrag] = useState(false);
  const [file, setFile] = useState(null);
  const [form, setForm] = useState({ name: "", amount: "", category: "", date: "", notes: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setDrag(false);
    const f = e.dataTransfer.files[0];
    if (f) setFile(f);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: "", amount: "", category: "", date: "", notes: "" });
    setFile(null);
  };

  return (
    <div className="dash-page">
      <div className="dash-page-header">
        <div>
          <h1 className="dash-page-title">Upload Expense 📤</h1>
          <p className="dash-page-sub">Drop a receipt or fill in the details manually</p>
        </div>
      </div>

      {submitted && (
        <div className="upload-success">
          🐜 Logged! +120 XP earned. AccountAnt categorized your expense.
        </div>
      )}

      <div className="upload-grid">
        {/* Drop zone */}
        <div className="dash-card upload-drop-card">
          <div
            className={`drop-zone ${drag ? "drag-over" : ""} ${file ? "has-file" : ""}`}
            onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
            onDragLeave={() => setDrag(false)}
            onDrop={handleDrop}
            onClick={() => document.getElementById("file-input").click()}
          >
            {file ? (
              <>
                <div className="drop-icon">✅</div>
                <div className="drop-title">{file.name}</div>
                <div className="drop-sub">Click to replace</div>
              </>
            ) : (
              <>
                <div className="drop-icon">📎</div>
                <div className="drop-title">Drop your receipt here</div>
                <div className="drop-sub">PNG, JPG, or PDF · Click to browse</div>
              </>
            )}
            <input
              id="file-input"
              type="file"
              accept="image/*,.pdf"
              style={{ display: "none" }}
              onChange={(e) => setFile(e.target.files[0])}
            />
          </div>

          <div className="upload-or">
            <div className="or-line" /><span>or log manually</span><div className="or-line" />
          </div>

          {/* WhatsApp option */}
          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noreferrer"
            className="wa-upload-btn"
          >
            <span>💬</span>
            <span>Send receipt via WhatsApp</span>
            <span className="wa-arrow">→</span>
          </a>
        </div>

        {/* Manual form */}
        <div className="dash-card upload-form-card">
          <h2 className="dash-card-title">Expense Details</h2>
          <form onSubmit={handleSubmit} className="upload-form">
            <div className="form-group">
              <label className="form-label">Description</label>
              <input
                className="form-input"
                placeholder="e.g. Ring light for studio"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Amount ($)</label>
                <input
                  className="form-input"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Date</label>
                <input
                  className="form-input"
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Category</label>
              <select
                className="form-input form-select"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                required
              >
                <option value="">Select category...</option>
                {CATS.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Notes (optional)</label>
              <textarea
                className="form-input form-textarea"
                placeholder="Any extra context for the ant..."
                rows={3}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
            </div>

            <button type="submit" className="btn-primary upload-submit-btn">
              Log Expense 🐜
            </button>
          </form>
        </div>
      </div>

      {/* AI hint */}
      <div className="dash-card upload-hint-card">
        <span className="hint-ant">🐜</span>
        <p><strong>AccountAnt tip:</strong> Upload the actual receipt image and our AI will fill in the details for you automatically — and flag if it looks personal rather than business.</p>
      </div>
    </div>
  );
}