import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

const API = "http://127.0.0.1:5000"; // ✅ fixed + removed extra ;

function useCounter(target, duration = 1800) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      let start = null;
      const step = (ts) => {
        if (!start) start = ts;
        const p = Math.min((ts - start) / duration, 1);
        setVal(Math.floor(p * target));
        if (p < 1) requestAnimationFrame(step);
        else setVal(target);
      };
      requestAnimationFrame(step);
    });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target, duration]);
  return [val, ref];
}

function Counter({ target, suffix = "" }) {
  const [val, ref] = useCounter(target);
  return <span ref={ref}>{val}{suffix}</span>;
}

export default function HomePage() {
  const navigate = useNavigate();

  // ❌ REMOVED backend call (no /stats API in Flask)
  // const [stats, setStats] = useState(null);

  // useEffect(() => {
  //   fetch(`${API}/stats`).then(r => r.json()).then(setStats).catch(() => {});
  // }, []);

  // ✅ STATIC DATA (so UI still works same)
  const stats = {
    diseases_covered: 40,
    symptoms_tracked: 132,
    datasets_used: 5
  };

  return (
    <div style={{ fontFamily: "var(--font)", overflowX: "hidden" }}>

      {/* HERO */}
      <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: 68 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}>

          {/* LEFT */}
          <div>
            <h1 style={{ fontSize: "48px", fontWeight: 800 }}>
              Diagnose Your Health Instantly
            </h1>

            <p style={{ marginTop: 20 }}>
              Enter symptoms and get AI-powered diagnosis with diet & workout plan.
            </p>

            <div style={{ marginTop: 30 }}>
              <button onClick={() => navigate("/predict")}>
                Start Diagnosis →
              </button>
            </div>

            {/* ✅ stats still working */}
            <div style={{ marginTop: 40 }}>
              <div>
                <Counter target={stats.diseases_covered} suffix="+" /> Diseases
              </div>
              <div>
                <Counter target={stats.symptoms_tracked} suffix="+" /> Symptoms
              </div>
              <div>
                <Counter target={stats.datasets_used} /> Datasets
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}