import { useState } from "react";

const PLATFORMS = ["YouTube", "Instagram", "TikTok", "Twitch", "Podcast", "Blog", "Other"];
const NICHES    = ["Lifestyle", "Tech", "Beauty", "Gaming", "Finance", "Travel", "Food", "Fitness", "Education", "Other"];
const BUSINESS_TYPES = ["Sole Proprietor", "LLC", "S-Corp", "Partnership", "Other"];

export default function Profile() {
  const [saved, setSaved] = useState(false);
  const [profile, setProfile] = useState({
    displayName:  "Alex Creator",
    email:        "alex@example.com",
    phone:        "",
    platforms:    ["YouTube", "Instagram"],
    niche:        "Lifestyle",
    businessType: "Sole Proprietor",
    taxId:        "",
    stateCode:    "",
    fiscalYear:   "Calendar (Jan–Dec)",
    notes:        "",
  });

  const togglePlatform = (p) => {
    setProfile(prev => ({
      ...prev,
      platforms: prev.platforms.includes(p)
        ? prev.platforms.filter(x => x !== p)
        : [...prev.platforms, p],
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="dash-page">
      <div className="dash-page-header">
        <div>
          <h1 className="dash-page-title">Creator Profile 🐜</h1>
          <p className="dash-page-sub">Tell AccountAnt about you — helps with smarter categorization</p>
        </div>
      </div>

      {saved && (
        <div className="upload-success">🐜 Profile saved! +50 XP earned.</div>
      )}

      <form onSubmit={handleSave} className="profile-grid">
        {/* Personal info */}
        <div className="dash-card profile-section">
          <h2 className="profile-section-title">👤 About You</h2>

          <div className="form-group">
            <label className="form-label">Display Name</label>
            <input className="form-input" value={profile.displayName}
              onChange={e => setProfile({...profile, displayName: e.target.value})} />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-input" type="email" value={profile.email}
                onChange={e => setProfile({...profile, email: e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">WhatsApp / Phone</label>
              <input className="form-input" type="tel" placeholder="+1 555 000 0000"
                value={profile.phone}
                onChange={e => setProfile({...profile, phone: e.target.value})} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Content Niche</label>
            <select className="form-input form-select" value={profile.niche}
              onChange={e => setProfile({...profile, niche: e.target.value})}>
              {NICHES.map(n => <option key={n}>{n}</option>)}
            </select>
          </div>
        </div>

        {/* Platforms */}
        <div className="dash-card profile-section">
          <h2 className="profile-section-title">📱 Your Platforms</h2>
          <p className="profile-section-sub">Select all that apply — used to categorize brand deals</p>
          <div className="platform-grid">
            {PLATFORMS.map(p => (
              <button
                type="button"
                key={p}
                className={`platform-chip ${profile.platforms.includes(p) ? "selected" : ""}`}
                onClick={() => togglePlatform(p)}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Business / Tax */}
        <div className="dash-card profile-section">
          <h2 className="profile-section-title">🧾 Business & Tax Info</h2>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Business Structure</label>
              <select className="form-input form-select" value={profile.businessType}
                onChange={e => setProfile({...profile, businessType: e.target.value})}>
                {BUSINESS_TYPES.map(b => <option key={b}>{b}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">State / Province</label>
              <input className="form-input" placeholder="e.g. CA, NY, TX"
                value={profile.stateCode}
                onChange={e => setProfile({...profile, stateCode: e.target.value})} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">EIN / Tax ID <span className="form-optional">(optional)</span></label>
              <input className="form-input" placeholder="XX-XXXXXXX"
                value={profile.taxId}
                onChange={e => setProfile({...profile, taxId: e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">Fiscal Year</label>
              <select className="form-input form-select" value={profile.fiscalYear}
                onChange={e => setProfile({...profile, fiscalYear: e.target.value})}>
                <option>Calendar (Jan–Dec)</option>
                <option>April–March</option>
                <option>July–June</option>
              </select>
            </div>
          </div>
        </div>

        {/* Notes for ant */}
        <div className="dash-card profile-section profile-notes-section">
          <h2 className="profile-section-title">🐜 Notes for AccountAnt</h2>
          <p className="profile-section-sub">Anything special the AI should know about your business?</p>
          <textarea
            className="form-input form-textarea"
            rows={4}
            placeholder="e.g. I film from home, use my car for brand trips, have a co-creator I split costs with..."
            value={profile.notes}
            onChange={e => setProfile({...profile, notes: e.target.value})}
          />
        </div>

        <div className="profile-save-row">
          <button type="submit" className="btn-primary profile-save-btn">
            Save Profile 🐜
          </button>
          <span className="profile-save-note">Changes improve your AI categorization accuracy</span>
        </div>
      </form>
    </div>
  );
}