import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import { useSocket } from '../contexts/SocketContext';

const C = {
  bg: "#f4f6fb",
  surface: "#ffffff",
  surface2: "#f0f4ff",
  blue: "#0e63bd",
  blueDeep: "#0a4fa0",
  bluePale: "#e8f0fb",
  blueMid: "#b8d0f5",
  red: "#dc2626",
  redPale: "#fef2f2",
  amber: "#d97706",
  amberPale: "#fffbeb",
  green: "#059669",
  greenPale: "#ecfdf5",
  text: "#111827",
  textMid: "#4b5563",
  textMute: "#9ca3af",
  border: "rgba(0,0,0,0.07)",
  border2: "rgba(14,99,189,0.15)",
};

const FONT_DISPLAY = "'Playfair Display', Georgia, serif";
const FONT_BODY = "Georgia, 'Times New Roman', serif";
const FONT_MONO = "'DM Mono', 'Courier New', monospace";

const DEPTS = [
  { id: "opd", name: "General OPD", waiting: 12, avgWait: 18, open: true },
  { id: "card", name: "Cardiology", waiting: 5, avgWait: 25, open: true },
  { id: "orth", name: "Orthopaedics", waiting: 8, avgWait: 20, open: true },
  { id: "paed", name: "Paediatrics", waiting: 3, avgWait: 12, open: true },
  { id: "ent", name: "ENT", waiting: 4, avgWait: 10, open: true },
  { id: "derm", name: "Dermatology", waiting: 9, avgWait: 15, open: false },
];

function pad(n) { return String(n).padStart(3, "0"); }

export default function ClientPortal() {
  const navigate = useNavigate();
  const socket = useSocket();
  const [token, setToken] = useState("");
  const [department, setDepartment] = useState("");
  const [registered, setRegistered] = useState(false);
  const [position, setPosition] = useState(null);
  const [queue, setQueue] = useState([]);
  const [broadcasts, setBroadcasts] = useState([]);
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  useEffect(() => {
    if (!socket) return;

    socket.on('patient_called', (data) => {
      if (data.token === token) {
        setBroadcasts(prev => [...prev, { msg: `Patient ${token} please proceed to counter!`, type: 'success' }]);
      }
    });

    socket.on('broadcast_alert', (data) => {
      setBroadcasts(prev => [...prev, data]);
    });

    return () => {
      socket.off('patient_called');
      socket.off('broadcast_alert');
    };
  }, [socket, token]);

  async function registerPatient(e) {
    e.preventDefault();
    if (!token || !department) {
      alert("Please fill in all fields");
      return;
    }
    
    try {
      const res = await axios.post(`${API_URL}/api/queue/register`, {
        name: "Patient",
        token,
        department,
        phone: "",
        priority: "normal"
      });
      
      setRegistered(true);
      setPosition(1);
      
      // Fetch live queue to get position
      const queueRes = await axios.get(`${API_URL}/api/queue/live`);
      setQueue(queueRes.data.queue);
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: C.bg, display: "flex", flexDirection: "column" }}>
      {/* Navbar */}
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 40px", background: C.surface, borderBottom: `1px solid ${C.border}` }}>
        <a href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <div style={{ width: 34, height: 34, borderRadius: 9, background: C.blue, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 16, fontFamily: FONT_MONO, fontWeight: 700 }}>M</div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, fontFamily: FONT_DISPLAY, color: C.text, letterSpacing: "-0.02em" }}>MediQueue</div>
            <div style={{ fontSize: 9, fontFamily: FONT_MONO, color: C.textMute, letterSpacing: "0.08em" }}>PATIENT PORTAL</div>
          </div>
        </a>
        <button onClick={() => navigate("/")} style={{ fontFamily: FONT_DISPLAY, fontSize: 13, fontWeight: 600, color: C.blue, textDecoration: "none", border: `1.5px solid ${C.blue}`, padding: "7px 18px", borderRadius: 7, background: "transparent", cursor: "pointer" }}>
          Back to Home
        </button>
      </nav>

      {/* Main Content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "40px", maxWidth: 1200, margin: "0 auto", width: "100%" }}>
        {!registered ? (
          /* Registration Form */
          <div style={{ background: C.surface, borderRadius: 18, padding: "40px", maxWidth: 500, margin: "0 auto" }}>
            <h1 style={{ fontSize: 32, fontWeight: 700, fontFamily: FONT_DISPLAY, color: C.text, margin: "0 0 12px" }}>Register</h1>
            <p style={{ color: C.textMid, fontFamily: FONT_BODY, fontSize: 15, margin: "0 0 30px" }}>Enter your details to join the queue</p>

            <form onSubmit={registerPatient}>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: 12, fontFamily: FONT_MONO, color: C.textMid, marginBottom: 8, letterSpacing: "0.1em" }}>TOKEN/ID (Optional)</label>
                <input type="text" value={token} onChange={e => setToken(e.target.value)}
                  placeholder="e.g., A001"
                  style={{ width: "100%", padding: "12px 14px", borderRadius: 10, fontSize: 14, fontFamily: FONT_MONO, border: `1px solid ${C.border}`, background: C.bg, outline: "none" }} />
              </div>

              <div style={{ marginBottom: 24 }}>
                <label style={{ display: "block", fontSize: 12, fontFamily: FONT_MONO, color: C.textMid, marginBottom: 8, letterSpacing: "0.1em" }}>DEPARTMENT</label>
                <select value={department} onChange={e => setDepartment(e.target.value)}
                  style={{ width: "100%", padding: "12px 14px", borderRadius: 10, fontSize: 14, fontFamily: FONT_MONO, border: `1px solid ${C.border}`, background: C.bg, outline: "none" }}>
                  <option value="">Select a department...</option>
                  {DEPTS.map(d => (
                    <option key={d.id} value={d.name}>{d.name}</option>
                  ))}
                </select>
              </div>

              <button type="submit" style={{ width: "100%", padding: "14px 0", borderRadius: 10, border: "none", background: C.blue, color: "#fff", fontFamily: FONT_DISPLAY, fontSize: 16, fontWeight: 700, cursor: "pointer" }}>
                Join Queue →
              </button>
            </form>
          </div>
        ) : (
          /* Queue Status */
          <div style={{ textAlign: "center" }}>
            <div style={{ marginBottom: 40 }}>
              <div style={{ fontSize: 14, fontFamily: FONT_MONO, color: C.textMute, letterSpacing: "0.1em", marginBottom: 4 }}>YOUR TOKEN</div>
              <div style={{ fontSize: 56, fontWeight: 700, fontFamily: FONT_MONO, color: C.blue, letterSpacing: "0.1em" }}>{pad(token)}</div>
            </div>

            <div style={{ background: C.surface, borderRadius: 18, padding: "32px", marginBottom: 40 }}>
              <div style={{ fontSize: 14, fontFamily: FONT_MONO, color: C.textMute, letterSpacing: "0.1em", marginBottom: 8 }}>DEPARTMENT</div>
              <div style={{ fontSize: 24, fontWeight: 700, fontFamily: FONT_DISPLAY, color: C.text }}>
                {department}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20, marginBottom: 40 }}>
              <div style={{ background: C.greenPale, borderRadius: 14, padding: "24px", border: `2px solid ${C.green}` }}>
                <div style={{ fontSize: 12, fontFamily: FONT_MONO, color: C.green, letterSpacing: "0.1em", marginBottom: 8 }}>POSITION IN QUEUE</div>
                <div style={{ fontSize: 40, fontWeight: 700, fontFamily: FONT_MONO, color: C.green }}>#{position || 1}</div>
              </div>
              <div style={{ background: C.amberPale, borderRadius: 14, padding: "24px", border: `2px solid ${C.amber}` }}>
                <div style={{ fontSize: 12, fontFamily: FONT_MONO, color: C.amber, letterSpacing: "0.1em", marginBottom: 8 }}>EST. WAIT TIME</div>
                <div style={{ fontSize: 40, fontWeight: 700, fontFamily: FONT_MONO, color: C.amber }}>~20 min</div>
              </div>
            </div>

            {broadcasts.length > 0 && (
              <div style={{ background: C.bluePale, border: `2px solid ${C.blue}`, borderRadius: 14, padding: "18px", marginTop: 24 }}>
                <div style={{ fontFamily: FONT_MONO, fontSize: 12, color: C.blue, letterSpacing: "0.1em", marginBottom: 8 }}>📢 ANNOUNCEMENTS</div>
                {broadcasts.map((b, i) => (
                  <div key={i} style={{ fontSize: 14, color: C.text, fontFamily: FONT_BODY, marginBottom: i < broadcasts.length - 1 ? 8 : 0 }}>
                    {b.msg || b}
                  </div>
                ))}
              </div>
            )}

            <button onClick={() => { setRegistered(false); setToken(""); setDepartment(""); }} style={{ marginTop: 32, padding: "12px 28px", borderRadius: 10, border: `2px solid ${C.blue}`, background: "transparent", color: C.blue, fontFamily: FONT_DISPLAY, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
              ← Register Another
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ padding: "20px", textAlign: "center", background: C.surface, borderTop: `1px solid ${C.border}`, fontFamily: FONT_MONO, fontSize: 12, color: C.textMute }}>
        MediQueue © {new Date().getFullYear()} - Patient Portal
      </div>
    </div>
  );
}
