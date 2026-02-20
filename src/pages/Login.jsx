import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    login();
    navigate("/dashboard");
  };

  return (
    <div className="login-root">
      <div className="login-card">
        <div className="login-mascot">🐜</div>
        <h1 className="login-title">accountAnt</h1>
        <p className="login-sub">Your AI bookkeeper is ready.</p>
        <button onClick={handleLogin} className="btn-primary login-btn">
          Demo Login
        </button>
        <p className="login-note">No account needed · Just exploring</p>
      </div>
    </div>
  );
}