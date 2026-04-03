import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PredictorPage() {
  const [input, setInput] = useState("");
  const [symptoms, setSymptoms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const API = "http://127.0.0.1:5000";

  // ADD SYMPTOM
  const addSymptom = () => {
    const value = input.trim().toLowerCase();

    if (!value) return;

    if (!symptoms.includes(value)) {
      setSymptoms([...symptoms, value]);
    }

    setInput("");
  };

  // REMOVE SYMPTOM
  const removeSymptom = (s) => {
    setSymptoms(symptoms.filter((x) => x !== s));
  };

  // ANALYZE
  const analyze = async () => {
    if (symptoms.length < 2) {
      setError("Add at least 2 symptoms");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${API}/predict`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ symptoms })
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Prediction failed");
        setLoading(false);
        return;
      }

      navigate("/dashboard", { state: data });

    } catch (err) {
      setError("Backend not running or wrong API URL");
    }

    setLoading(false);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#050816",
      color: "#fff",
      paddingTop: 120,
      textAlign: "center",
      fontFamily: "var(--font)"
    }}>

      {/* TITLE */}
      <h1 style={{
        fontSize: 42,
        marginBottom: 10,
        background: "linear-gradient(90deg,#00d4ff,#00e5a0)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent"
      }}>
        AI Symptom Checker
      </h1>

      <p style={{ color: "#8899b0", marginBottom: 30 }}>
        Enter your symptoms to get AI-powered health insights
      </p>

      {/* INPUT */}
      <div style={{ marginBottom: 25 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addSymptom()}
          placeholder="Enter symptom (e.g. fever)"
          style={{
            padding: 14,
            width: 280,
            borderRadius: 12,
            border: "1px solid rgba(255,255,255,0.1)",
            background: "#0b1224",
            color: "#fff",
            outline: "none",
            marginRight: 10
          }}
        />

        <button onClick={addSymptom} style={{
          padding: 14,
          borderRadius: 12,
          border: "none",
          background: "#00d4ff",
          cursor: "pointer",
          fontWeight: "bold"
        }}>
          Add
        </button>
      </div>

      {/* SYMPTOMS TAGS */}
      <div style={{ marginBottom: 25 }}>
        {symptoms.map((s, i) => (
          <span key={i} style={{
            margin: 6,
            padding: "8px 14px",
            background: "linear-gradient(135deg,#00d4ff22,#00e5a022)",
            borderRadius: 20,
            display: "inline-flex",
            alignItems: "center",
            gap: 6
          }}>
            {s}
            <span
              onClick={() => removeSymptom(s)}
              style={{ cursor: "pointer", color: "#ff4d6d" }}
            >
              ✖
            </span>
          </span>
        ))}
      </div>

      {/* QUICK SUGGESTIONS */}
      <div style={{ marginBottom: 30 }}>
        {["fever", "cough", "headache", "nausea", "itching", "fatigue"].map(s => (
          <button
            key={s}
            onClick={() => {
              if (!symptoms.includes(s)) {
                setSymptoms([...symptoms, s]);
              }
            }}
            style={{
              margin: 6,
              padding: "8px 12px",
              borderRadius: 10,
              border: "1px solid #00d4ff33",
              background: "#0b1224",
              color: "#00d4ff",
              cursor: "pointer"
            }}
          >
            {s}
          </button>
        ))}
      </div>

      {/* ANALYZE BUTTON */}
      <button onClick={analyze} style={{
        padding: "16px 50px",
        borderRadius: 14,
        background: "linear-gradient(90deg,#00d4ff,#00e5a0)",
        border: "none",
        fontWeight: "bold",
        fontSize: 16,
        cursor: "pointer",
        boxShadow: "0 0 20px #00d4ff55"
      }}>
        {loading ? "🧠 Analyzing..." : "Analyze Symptoms"}
      </button>

      {/* ERROR */}
      {error && (
        <p style={{
          color: "#ff4d6d",
          marginTop: 20,
          background: "#ff4d6d22",
          padding: 10,
          borderRadius: 10,
          display: "inline-block"
        }}>
          {error}
        </p>
      )}

    </div>
  );
}