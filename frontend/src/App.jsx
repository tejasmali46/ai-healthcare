import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import HomePage from "./pages/HomePage";
import PredictorPage from "./pages/PredictorPage";
import DashboardPage from "./pages/DashboardPage";
import ProfilePage from "./pages/ProfilePage"; // ✅ added
import "./index.css";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { to: "/home", label: "Home", icon: "⌂" }, // ✅ fixed
    { to: "/predict", label: "Diagnose", icon: "⚕" },
    { to: "/dashboard", label: "Dashboard", icon: "◈" },
  ];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 999,
      height: 68,
      background: scrolled ? "rgba(4,6,15,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(24px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(0,212,255,0.08)" : "1px solid transparent",
      transition: "all 0.4s ease",
      display: "flex", alignItems: "center",
      padding: "0 40px",
      justifyContent: "space-between",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{
          width: 38, height: 38,
          background: "linear-gradient(135deg, rgba(0,212,255,0.15), rgba(0,212,255,0.3))",
          border: "1px solid rgba(0,212,255,0.4)",
          borderRadius: 10,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 18, boxShadow: "0 0 20px rgba(0,212,255,0.2)",
        }}>⚕</div>
        <div>
          <div style={{ fontWeight: 800, fontSize: 18, letterSpacing: "-0.5px", color: "#e8edf5", lineHeight: 1 }}>
            Health<span style={{ color: "#00d4ff" }}>AI</span>
          </div>
          <div style={{ fontSize: 10, color: "rgba(0,212,255,0.5)", letterSpacing: 2, textTransform: "uppercase", fontWeight: 600 }}>
            Prediction System
          </div>
        </div>
      </div>

      <div style={{
        display: "flex",
        gap: 4,
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 100,
        padding: 4
      }}>
        {links.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/home"}
            style={({ isActive }) => ({
              padding: "8px 22px",
              borderRadius: 100,
              fontSize: 13,
              fontWeight: 600,
              textDecoration: "none",
              fontFamily: "var(--font)",
              letterSpacing: "0.2px",
              transition: "all 0.25s ease",
              display: "flex",
              alignItems: "center",
              gap: 6,
              background: isActive
                ? "linear-gradient(135deg, rgba(0,212,255,0.2), rgba(0,168,204,0.15))"
                : "transparent",
              border: isActive
                ? "1px solid rgba(0,212,255,0.3)"
                : "1px solid transparent",
              color: isActive ? "#00d4ff" : "#8899b0",
              boxShadow: isActive
                ? "0 0 16px rgba(0,212,255,0.15)"
                : "none",
            })}
          >
            <span style={{ fontSize: 12 }}>{icon}</span>
            {label}
          </NavLink>
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: "#00e5a0",
          boxShadow: "0 0 10px #00e5a0",
          animation: "glow-pulse 2s ease-in-out infinite"
        }} />
        <span style={{
          fontSize: 12,
          color: "#445566",
          fontWeight: 600,
          letterSpacing: 0.5
        }}>
          AI Online
        </span>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<ProfilePage />} />   {/* ✅ FIXED */}
          <Route path="/home" element={<HomePage />} />
          <Route path="/predict" element={<PredictorPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/dashboard/:disease" element={<DashboardPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}