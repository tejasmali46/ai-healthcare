import { useLocation, useNavigate } from "react-router-dom";

export default function DashboardPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return (
      <div style={{ color: "#fff", textAlign: "center", marginTop: 100 }}>
        <h2>No data found</h2>
        <button onClick={() => navigate("/predict")}>
          Go Back
        </button>
      </div>
    );
  }

  const data = state;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#050816",
      color: "#fff",
      padding: 40,
      fontFamily: "sans-serif"
    }}>

      {/* HEADER */}
      <h1 style={{
        marginBottom: 30,
        background: "linear-gradient(90deg,#00d4ff,#00e5a0)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent"
      }}>
        Health Dashboard
      </h1>

      {/* TOP DISEASE */}
      <div style={{
        padding: 25,
        borderRadius: 20,
        background: "linear-gradient(135deg,#00d4ff22,#00e5a022)",
        marginBottom: 30
      }}>
        <h2 style={{ marginBottom: 10 }}>
          🧠 {data.top_disease}
        </h2>
        <p style={{ color: "#aaa" }}>{data.description}</p>
      </div>

      {/* AI PREDICTIONS */}
      <h2>🤖 AI Predictions</h2>

      <div style={{ marginTop: 20 }}>
        {data.predictions?.map((p, i) => (
          <div key={i} style={{
            marginBottom: 15,
            padding: 15,
            borderRadius: 12,
            background: i === 0 ? "#00d4ff22" : "#ffffff10"
          }}>

            <div style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 6
            }}>
              <span>{p.disease}</span>
              <span>{(p.confidence * 100).toFixed(1)}%</span>
            </div>

            {/* CONFIDENCE BAR */}
            <div style={{
              height: 8,
              background: "#222",
              borderRadius: 10
            }}>
              <div style={{
                width: `${p.confidence * 100}%`,
                height: "100%",
                background: "#00d4ff",
                borderRadius: 10
              }} />
            </div>

          </div>
        ))}
      </div>

      {/* PRECAUTIONS */}
      <h2 style={{ marginTop: 30 }}>⚠️ Precautions</h2>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
        gap: 15
      }}>
        {data.precautions?.map((p, i) => (
          <div key={i} style={{
            padding: 15,
            borderRadius: 12,
            background: "rgba(255,77,109,0.1)"
          }}>
            {p}
          </div>
        ))}
      </div>

      {/* DIET */}
      <h2 style={{ marginTop: 40 }}>🥗 Diet Plan</h2>
      <div style={{ display: "flex", gap: 15, flexWrap: "wrap" }}>
        {data.diet?.map((d, i) => (
          <div key={i} style={{
            padding: 15,
            background: "rgba(0,255,150,0.1)",
            borderRadius: 10,
            border: "1px solid rgba(0,255,150,0.2)"
          }}>
            {d}
          </div>
        ))}
      </div>

      {/* WORKOUT */}
      <h2 style={{ marginTop: 30 }}>🏃 Workout</h2>
      <div style={{ display: "flex", gap: 15, flexWrap: "wrap" }}>
        {data.workout?.map((w, i) => (
          <div key={i} style={{
            padding: 15,
            background: "rgba(255,200,0,0.1)",
            borderRadius: 10,
            border: "1px solid rgba(255,200,0,0.2)"
          }}>
            {w}
          </div>
        ))}
      </div>

      {/* MEDICATION */}
      <h2 style={{ marginTop: 30 }}>💊 Medications</h2>
      <div style={{ display: "flex", gap: 15, flexWrap: "wrap" }}>
        {data.medications?.map((m, i) => (
          <div key={i} style={{
            padding: 15,
            background: "rgba(0,212,255,0.1)",
            borderRadius: 10,
            border: "1px solid rgba(0,212,255,0.2)"
          }}>
            {m}
          </div>
        ))}
      </div>

      {/* BACK BUTTON */}
      <div style={{ marginTop: 40 }}>
        <button onClick={() => navigate("/predict")} style={{
          padding: "12px 25px",
          borderRadius: 10,
          border: "none",
          background: "linear-gradient(90deg,#00d4ff,#00a8cc)",
          color: "#000",
          fontWeight: "bold",
          cursor: "pointer"
        }}>
          ← Back to Predictor
        </button>
      </div>

    </div>
  );
}