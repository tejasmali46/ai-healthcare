import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ProfilePage() {
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = () => {
    // ✅ validation (real, not lazy)
    if (!age || !weight || !height) {
      setError("All fields are required");
      return;
    }

    if (age < 1 || age > 120) {
      setError("Enter valid age");
      return;
    }

    if (weight < 20 || weight > 300) {
      setError("Enter valid weight");
      return;
    }

    if (height < 50 || height > 250) {
      setError("Enter valid height");
      return;
    }

    setError("");

    const userData = { age, weight, height };

    localStorage.setItem("user", JSON.stringify(userData));

    navigate("/home"); // ✅ better flow (not direct predict)
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#050816",
      color: "#fff",
      fontFamily: "var(--font)"
    }}>

      <div style={{
        width: 380,
        padding: 35,
        borderRadius: 20,
        background: "linear-gradient(145deg, rgba(13,21,38,0.9), rgba(8,13,26,0.95))",
        border: "1px solid rgba(0,212,255,0.15)",
        boxShadow: "0 0 40px rgba(0,212,255,0.08)"
      }}>

        <h2 style={{
          marginBottom: 25,
          fontWeight: 800,
          fontSize: 22,
          color: "#00d4ff"
        }}>
          Health Profile Setup
        </h2>

        {/* ERROR */}
        {error && (
          <div style={{
            marginBottom: 15,
            color: "#ff4d6d",
            fontSize: 13
          }}>
            ⚠ {error}
          </div>
        )}

        {/* AGE */}
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          style={inputStyle}
        />

        {/* WEIGHT */}
        <input
          type="number"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          style={inputStyle}
        />

        {/* HEIGHT */}
        <input
          type="number"
          placeholder="Height (cm)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          style={{ ...inputStyle, marginBottom: 20 }}
        />

        {/* BUTTON */}
        <button onClick={handleSubmit} style={{
          width: "100%",
          padding: 14,
          background: "linear-gradient(135deg,#00d4ff,#00a8cc)",
          border: "none",
          borderRadius: 12,
          fontWeight: 700,
          cursor: "pointer",
          color: "#000",
          fontSize: 15,
          transition: "all 0.2s"
        }}
        onMouseEnter={e => e.target.style.transform = "translateY(-2px)"}
        onMouseLeave={e => e.target.style.transform = "translateY(0)"}
        >
          Continue →
        </button>

      </div>
    </div>
  );
}

// ✅ reusable input style
const inputStyle = {
  width: "100%",
  padding: 12,
  marginBottom: 12,
  borderRadius: 10,
  border: "1px solid rgba(255,255,255,0.1)",
  background: "rgba(255,255,255,0.05)",
  color: "#fff",
  outline: "none",
  fontSize: 14
};