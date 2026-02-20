import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const NAV = [
  { id: "overview",  icon: "🏠", label: "Overview" },
  { id: "upload",    icon: "📤", label: "Upload" },
  { id: "records",   icon: "📋", label: "Records" },
  { id: "reports",   icon: "📊", label: "Reports" },
  { id: "profile",   icon: "🐜", label: "Profile" },
];

export default function Sidebar({ page, setPage }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo" onClick={() => navigate("/")}>
        <span className="sidebar-logo-ant">🐜</span>
        <span className="sidebar-logo-text">accountAnt</span>
      </div>

      {/* XP card */}
      <div className="sidebar-xp-card">
        <div className="sidebar-xp-top">
          <span className="sidebar-xp-level">LVL 42</span>
          <span className="sidebar-xp-streak">🔥 14</span>
        </div>
        <div className="sidebar-xp-bar">
          <div className="sidebar-xp-fill" style={{ width: "78%" }} />
        </div>
        <div className="sidebar-xp-label">2,840 / 3,000 XP</div>
      </div>

      {/* Nav links */}
      <nav className="sidebar-nav">
        {NAV.map((item) => (
          <button
            key={item.id}
            className={`sidebar-link ${page === item.id ? "active" : ""}`}
            onClick={() => setPage(item.id)}
          >
            <span className="sidebar-link-icon">{item.icon}</span>
            <span className="sidebar-link-label">{item.label}</span>
            {page === item.id && <span className="sidebar-link-dot" />}
          </button>
        ))}
      </nav>

      {/* WhatsApp CTA */}
      <div className="sidebar-wa-card">
        <div className="sidebar-wa-icon">💬</div>
        <p className="sidebar-wa-text">Log expenses on the go</p>
        <a
          href="https://wa.me/1234567890"
          target="_blank"
          rel="noreferrer"
          className="sidebar-wa-btn"
        >
          Start with WhatsApp
        </a>
      </div>

      {/* Logout */}
      <button className="sidebar-logout" onClick={handleLogout}>
        ← Log out
      </button>
    </aside>
  );
}