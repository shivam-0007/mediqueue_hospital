// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { useSocket } from "../contexts/SocketContext";

// const C = {
//   bg: "#f7f5f0", surface: "#ffffff", surface2: "#f0f4ff",
//   blue: "#0e63bd", blueDeep: "#0a4fa0", bluePale: "#e8f0fb",
//   border: "rgba(0,0,0,0.08)", border2: "rgba(14,99,189,0.18)",
//   text: "#111827", textMid: "#4b5563", textMute: "#9ca3af",
//   red: "#dc2626", redPale: "#fef2f2",
//   amber: "#d97706", amberPale: "#fffbeb",
//   green: "#059669", greenPale: "#ecfdf5",
// };
// const D = "'Playfair Display',Georgia,serif";
// const M = "'DM Mono','Courier New',monospace";
// const B = "Georgia,serif";
// const PORDER = { critical: 0, urgent: 1, normal: 2 };
// const PCOL = { critical: C.red, urgent: C.amber, normal: C.green };
// const PBG = { critical: C.redPale, urgent: C.amberPale, normal: C.greenPale };
// const PLAB = { critical: "Critical", urgent: "Urgent", normal: "Normal" };

// function PBadge({ p }) {
//   return <span style={{ fontFamily: M, fontSize: 10, fontWeight: 700, letterSpacing: "0.05em", padding: "2px 8px", borderRadius: 4, background: PBG[p], color: PCOL[p], border: `1px solid ${PCOL[p]}30` }}>{PLAB[p]}</span>;
// }

// function waitMin(ts) {
//   const diff = Math.floor((Date.now() - new Date(ts).getTime()) / 60000);
//   return isNaN(diff) ? 0 : diff;
// }

// const TABS = [
//   { id: "queue", label: "Live Queue", icon: "⚡" },
//   { id: "counters", label: "Counters", icon: "🖥" },
//   { id: "priority", label: "Triage", icon: "🔺" },
//   { id: "analytics", label: "Analytics", icon: "📊" },
//   { id: "staff", label: "Staff", icon: "👥" },
//   { id: "broadcast", label: "Broadcast", icon: "📢" },
// ];

// function Panel({ title, sub, right, children }) {
//   return (
//     <div>
//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
//         <div>
//           <h2 style={{ fontSize: 22, fontWeight: 700, fontFamily: D, color: C.text, margin: "0 0 4px", letterSpacing: "-0.03em" }}>{title}</h2>
//           {sub && <p style={{ color: C.textMid, fontSize: 14, margin: 0, fontFamily: B }}>{sub}</p>}
//         </div>
//         {right}
//       </div>
//       {children}
//     </div>
//   );
// }

// function LiveQueue({ queue, onCall, onRemove, loading }) {
//   const [filter, setFilter] = useState("all");
//   const [search, setSearch] = useState("");
//   const shown = queue.filter(p => (filter === "all" || p.priority === filter) && (!search || p.name.toLowerCase().includes(search.toLowerCase()) || p.token.toLowerCase().includes(search.toLowerCase())));
  
//   return (
//     <Panel title="Live Queue" sub={`${queue.length} patients waiting — priority sorted`}
//       right={<span style={{ fontFamily: M, fontSize: 11, color: C.green, background: C.greenPale, border: `1px solid ${C.green}30`, padding: "4px 10px", borderRadius: 99 }}>● LIVE</span>}>
//       <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
//         <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name or token…" disabled={loading}
//           style={{ flex: 1, minWidth: 180, padding: "9px 14px", borderRadius: 9, fontSize: 13, fontFamily: M, background: C.surface, border: `1px solid ${C.border}`, color: C.text, outline: "none" }} />
//         {["all", "critical", "urgent", "normal"].map(f => (
//           <button key={f} onClick={() => setFilter(f)} disabled={loading} style={{ padding: "9px 14px", borderRadius: 9, border: "none", cursor: loading ? "not-allowed" : "pointer", fontFamily: M, fontSize: 11, fontWeight: 700, letterSpacing: "0.04em", background: filter === f ? (f === "all" ? C.blue : PCOL[f]) : C.surface, color: filter === f ? "#fff" : C.textMid, border: `1px solid ${filter === f ? (f === "all" ? C.blue : PCOL[f]) : C.border}`, opacity: loading ? 0.5 : 1 }}>{f === "all" ? "ALL" : PLAB[f]}</button>
//         ))}
//       </div>
//       <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, overflow: "hidden" }}>
//         <div style={{ display: "grid", gridTemplateColumns: "36px 1fr 110px 120px 60px 90px 140px", padding: "9px 16px", background: C.surface2, gap: 10, borderBottom: `1px solid ${C.border}` }}>
//           {["#", "Patient", "Token", "Dept", "Wait", "Priority", "Action"].map(h => (
//             <div key={h} style={{ fontSize: 10, fontFamily: M, color: C.textMute, letterSpacing: "0.06em" }}>{h}</div>
//           ))}
//         </div>
//         {loading ? (
//           <div style={{ padding: "36px", textAlign: "center", color: C.textMute, fontFamily: M, fontSize: 13 }}>Loading queue...</div>
//         ) : shown.length === 0 ? (
//           <div style={{ padding: "36px", textAlign: "center", color: C.textMute, fontFamily: M, fontSize: 13 }}>No patients match this filter.</div>
//         ) : shown.map((p, i) => (
//           <div key={p._id || p.id} style={{ display: "grid", gridTemplateColumns: "36px 1fr 110px 120px 60px 90px 140px", padding: "11px 16px", gap: 10, alignItems: "center", borderBottom: `1px solid ${C.border}` }}>
//             <div style={{ fontFamily: M, fontSize: 12, color: C.textMute }}>{i + 1}</div>
//             <div style={{ fontFamily: D, fontSize: 13, fontWeight: 600, color: C.text }}>{p.name}</div>
//             <div style={{ fontFamily: M, fontSize: 12, color: C.blue, fontWeight: 700 }}>{p.token}</div>
//             <div style={{ fontSize: 12, color: C.textMid }}>{p.department}</div>
//             <div style={{ fontSize: 12, color: C.textMid }}>{waitMin(p.createdAt)}m</div>
//             <div><PBadge p={p.priority} /></div>
//             <button onClick={() => onCall(p)} style={{ padding: "6px 12px", borderRadius: 7, fontSize: 11, fontWeight: 700, fontFamily: M, background: C.green, color: "#fff", border: "none", cursor: "pointer" }}>Call</button>
//           </div>
//         ))}
//       </div>
//     </Panel>
//   );
// }

// function Counters({ counters, queue, onToggle, onCallNext, onComplete }) {
//   return (
//     <Panel title="Counters" sub="Control counters and manage patient flow">
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 14 }}>
//         {counters.map(c => (
//           <div key={c.id} style={{ background: C.surface, border: `1.5px solid ${c.open ? (c.currentPatient ? C.amber : C.green) : C.border}`, borderRadius: 16, overflow: "hidden", transition: "border-color 0.3s" }}>
//             <div style={{ padding: "14px 18px", background: c.open ? C.surface2 : C.bg, borderBottom: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//               <div>
//                 <div style={{ fontSize: 14, fontWeight: 700, fontFamily: D, color: C.text }}>{c.name}</div>
//                 <div style={{ fontSize: 12, color: C.textMid, fontFamily: M, marginTop: 1 }}>{c.staffName}</div>
//               </div>
//               <button onClick={() => onToggle(c.id)} style={{ padding: "4px 12px", borderRadius: 7, border: `1px solid ${c.open ? C.green + "30" : C.red + "30"}`, cursor: "pointer", fontFamily: M, fontSize: 10, fontWeight: 700, background: c.open ? C.greenPale : C.redPale, color: c.open ? C.green : C.red }}>
//                 {c.open ? "● OPEN" : "● CLOSED"}
//               </button>
//             </div>
//             <div style={{ padding: 18 }}>
//               {c.currentPatient ? (
//                 <>
//                   <div style={{ marginBottom: 14 }}>
//                     <div style={{ fontSize: 13, fontWeight: 700, color: C.text, fontFamily: D }}>{c.currentPatient.name}</div>
//                     <div style={{ fontSize: 11, color: C.textMute, fontFamily: M, marginTop: 2 }}>{c.currentPatient.token}</div>
//                   </div>
//                   <button onClick={() => onComplete(c.id, c.currentPatient._id)} style={{ width: "100%", padding: "9px 0", borderRadius: 9, border: `1px solid ${C.green}30`, background: C.greenPale, color: C.green, fontFamily: D, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>✓ Mark complete</button>
//                 </>
//               ) : (
//                 <>
//                   <div style={{ fontSize: 13, color: C.textMute, fontFamily: M, textAlign: "center", padding: "10px 0 14px" }}>{c.open ? "Counter available" : "Counter is closed"}</div>
//                   {c.open && <button onClick={() => onCallNext(c.id)} disabled={!queue.length} style={{ width: "100%", padding: "9px 0", borderRadius: 9, border: "none", background: queue.length ? C.blue : C.bg, color: queue.length ? "#fff" : C.textMute, fontFamily: D, fontSize: 13, fontWeight: 700, cursor: queue.length ? "pointer" : "not-allowed" }}>{queue.length ? `Call Next` : "Queue empty"}</button>}
//                 </>
//               )}
//             </div>
//           </div>
//         ))}
//       </div>
//     </Panel>
//   );
// }

// function Staff({ doctors, onStatus, loading }) {
//   const SC = { available: C.green, busy: C.amber, break: C.textMute, offline: C.red };
//   const SB = { available: C.greenPale, busy: C.amberPale, break: C.bg, offline: C.redPale };
  
//   return (
//     <Panel title="Staff Management" sub="Doctors, roles and availability status">
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 12 }}>
//         {doctors.map(d => (
//           <div key={d.id} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: "18px 20px" }}>
//             <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
//               <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
//                 <div style={{ width: 38, height: 38, borderRadius: 10, background: C.bluePale, border: `1px solid ${C.border2}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: M, fontSize: 14, fontWeight: 700, color: C.blue }}>{d.name.split(" ").pop()[0]}</div>
//                 <div>
//                   <div style={{ fontSize: 14, fontWeight: 700, color: C.text, fontFamily: D }}>{d.name}</div>
//                   <div style={{ fontSize: 11, color: C.textMid, fontFamily: M }}>{d.dept}</div>
//                 </div>
//               </div>
//               <span style={{ fontFamily: M, fontSize: 9, fontWeight: 700, letterSpacing: "0.06em", padding: "3px 8px", borderRadius: 99, background: SB[d.status || "available"], color: SC[d.status || "available"], border: `1px solid ${SC[d.status || "available"]}30` }}>{(d.status || "available").toUpperCase()}</span>
//             </div>
//             <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: C.surface2, borderRadius: 8, padding: "8px 12px", marginBottom: 14 }}>
//               <span style={{ fontSize: 11, color: C.textMid, fontFamily: M }}>Patients today</span>
//               <span style={{ fontSize: 16, fontWeight: 700, fontFamily: M, color: C.text }}>{d.seen || 0}</span>
//             </div>
//             <div style={{ display: "flex", gap: 5 }}>
//               {["available", "busy", "break"].map(s => (
//                 <button key={s} onClick={() => onStatus(d.id, s)} disabled={loading} style={{ flex: 1, padding: "6px 0", borderRadius: 7, cursor: loading ? "not-allowed" : "pointer", fontFamily: M, fontSize: 10, fontWeight: 700, background: (d.status || "available") === s ? SB[s] : "transparent", color: (d.status || "available") === s ? SC[s] : C.textMute, border: `1px solid ${(d.status || "available") === s ? SC[s] + "40" : C.border}`, opacity: loading ? 0.5 : 1 }}>{s}</button>
//               ))}
//             </div>
//           </div>
//         ))}
//       </div>
//     </Panel>
//   );
// }

// function Analytics({ analytics, loading }) {
//   if (loading) return <div>Loading analytics...</div>;
//   if (!analytics) return <div>No analytics data available.</div>;

//   return (
//     <Panel title="Analytics" sub="Real-time performance metrics">
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
//         <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: "18px 20px" }}>
//           <div style={{ fontSize: 11, fontFamily: M, color: C.textMute, letterSpacing: "0.06em" }}>Patients Served</div>
//           <div style={{ fontSize: 32, fontWeight: 700, fontFamily: M, color: C.green, marginTop: 8 }}>{analytics.served || 0}</div>
//         </div>
//         <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: "18px 20px" }}>
//           <div style={{ fontSize: 11, fontFamily: M, color: C.textMute, letterSpacing: "0.06em" }}>Avg Wait Time</div>
//           <div style={{ fontSize: 32, fontWeight: 700, fontFamily: M, color: C.blue, marginTop: 8 }}>{analytics.avgWaitTime || 0} min</div>
//         </div>
//         <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: "18px 20px" }}>
//           <div style={{ fontSize: 11, fontFamily: M, color: C.textMute, letterSpacing: "0.06em" }}>Currently Waiting</div>
//           <div style={{ fontSize: 32, fontWeight: 700, fontFamily: M, color: C.amber, marginTop: 8 }}>{analytics.waiting || 0}</div>
//         </div>
//       </div>
//     </Panel>
//   );
// }

// export default function AdminDashboard() {
//   const navigate = useNavigate();
//   const socket = useSocket();

//   const [tab, setTab] = useState("queue");
//   const [queue, setQueue] = useState([]);
//   const [counters, setCounters] = useState([]);
//   const [doctors, setDoctors] = useState([]);
//   const [analytics, setAnalytics] = useState(null);
//   const [loading, setLoading] = useState({ queue: true, staff: true, analytics: true });

//   const staffToken = localStorage.getItem('staffToken');
//   const adminData = JSON.parse(localStorage.getItem("staffUser") || "{}");
//   const adminName = adminData.name || "Admin";
//   const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

//   useEffect(() => {
//     const fetchQueue = async () => {
//       try {
//         const res = await axios.get(`${API_URL}/api/queue/live`);
//         setQueue(res.data.queue);
//       } catch (error) {
//         console.error("Failed to load queue:", error);
//       } finally {
//         setLoading(prev => ({ ...prev, queue: false }));
//       }
//     };
//     fetchQueue();
//   }, [API_URL]);

//   useEffect(() => {
//     if (!staffToken) return;
    
//     const fetchStaff = async () => {
//       try {
//         const res = await axios.get(`${API_URL}/api/staff`, {
//           headers: { Authorization: `Bearer ${staffToken}` }
//         });
//         const staff = res.data.staff;
//         setDoctors(staff);
        
//         const ctrs = staff.map((s, idx) => ({
//           id: s.id,
//           name: `Counter ${idx + 1}`,
//           staffName: s.name,
//           staffId: s.id,
//           dept: s.dept,
//           open: idx < 3,
//           currentPatient: null,
//           remaining: 0
//         }));
//         setCounters(ctrs);
//       } catch (error) {
//         console.error("Failed to load staff:", error);
//       } finally {
//         setLoading(prev => ({ ...prev, staff: false }));
//       }
//     };
//     fetchStaff();
//   }, [API_URL, staffToken]);

//   useEffect(() => {
//     const fetchAnalytics = async () => {
//       try {
//         const res = await axios.get(`${API_URL}/api/queue/analytics`);
//         setAnalytics(res.data);
//       } catch (error) {
//         console.error("Failed to load analytics:", error);
//       } finally {
//         setLoading(prev => ({ ...prev, analytics: false }));
//       }
//     };
//     fetchAnalytics();
//     const interval = setInterval(fetchAnalytics, 30000);
//     return () => clearInterval(interval);
//   }, [API_URL]);

//   async function callPatient(patient) {
//     try {
//       await axios.put(`${API_URL}/api/queue/call/${patient._id}`, {});
//       const res = await axios.get(`${API_URL}/api/queue/live`);
//       setQueue(res.data.queue);
//     } catch (error) {
//       console.error("Error calling patient:", error);
//     }
//   }

//   function setDocStatus(doctorId, status) {
//     axios.put(`${API_URL}/api/staff/${doctorId}/status`, { status }, {
//       headers: { Authorization: `Bearer ${staffToken}` }
//     }).then(() => {
//       setDoctors(ds => ds.map(d => d.id === doctorId ? { ...d, status } : d));
//     }).catch(err => console.error("Error updating status:", err));
//   }

//   return (
//     <div style={{ display: "flex", flexDirection: "column", height: "100vh", background: C.bg }}>
//       <nav style={{ background: C.blue, padding: "14px 32px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//         <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//           <div style={{ fontSize: 18, fontFamily: M, color: "#fff", fontWeight: 700 }}>M</div>
//           <div style={{ fontSize: 13, fontFamily: D, color: "#fff", letterSpacing: "-0.02em" }}>ADMIN DASHBOARD</div>
//         </div>
//         <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
//           <span style={{ fontFamily: D, fontSize: 13, color: C.textMid }}>Hi, <strong style={{ color: C.text }}>{adminName}</strong></span>
//           <button onClick={() => { localStorage.removeItem("staffToken"); localStorage.removeItem("staffUser"); navigate("/login"); }} style={{ padding: "7px 16px", borderRadius: 7, border: `1.5px solid ${C.border}`, background: "transparent", color: C.textMid, fontFamily: D, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Logout</button>
//         </div>
//       </nav>

//       <div style={{ background: C.blue, paddingBottom: 14 }}>
//         <div style={{ maxWidth: 1300, margin: "0 auto", padding: "0 32px" }}>
//           <div style={{ display: "flex", gap: 4, overflowX: "auto", paddingTop: 14 }}>
//             {TABS.map(t => (
//               <button key={t.id} onClick={() => setTab(t.id)} style={{ padding: "10px 20px", borderRadius: "10px 10px 0 0", border: "none", cursor: "pointer", fontFamily: D, fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", transition: "all 0.15s", background: tab === t.id ? C.bg : "rgba(255,255,255,0.12)", color: tab === t.id ? C.blue : "rgba(255,255,255,0.85)" }}>
//                 {t.icon} {t.label}
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div style={{ flex: 1, maxWidth: 1300, margin: "0 auto", width: "100%", padding: "28px 32px 60px" }}>
//         {tab === "queue" && <LiveQueue queue={queue} onCall={callPatient} loading={loading.queue} />}
//         {tab === "counters" && <Counters counters={counters} queue={queue} onCallNext={() => {}} onComplete={() => {}} onToggle={() => {}} />}
//         {tab === "staff" && <Staff doctors={doctors} onStatus={setDocStatus} loading={loading.staff} />}
//         {tab === "analytics" && <Analytics analytics={analytics} loading={loading.analytics} />}
//       </div>

//       <footer style={{ textAlign: "center", padding: "18px 32px", borderTop: `1px solid ${C.border}`, background: C.surface, fontFamily: M, fontSize: 12, color: C.textMute }}>
//         MediQueue Admin © {new Date().getFullYear()}
//       </footer>
//     </div>
//   );
// }


// import { useState, useEffect, useRef, useCallback } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { useSocket } from "../contexts/SocketContext";

// const C = {
//   bg: "#f7f5f0", surface: "#ffffff", surface2: "#f0f4ff",
//   blue: "#0e63bd", blueDeep: "#0a4fa0", bluePale: "#e8f0fb",
//   border: "rgba(0,0,0,0.08)", border2: "rgba(14,99,189,0.18)",
//   text: "#111827", textMid: "#4b5563", textMute: "#9ca3af",
//   red: "#dc2626", redPale: "#fef2f2",
//   amber: "#d97706", amberPale: "#fffbeb",
//   green: "#059669", greenPale: "#ecfdf5",
// };
// const D = "'Playfair Display',Georgia,serif";
// const M = "'DM Mono','Courier New',monospace";
// const B = "Georgia,serif";
// const PORDER = { critical:0, urgent:1, normal:2 };
// const PCOL   = { critical:C.red,     urgent:C.amber,     normal:C.green     };
// const PBG    = { critical:C.redPale, urgent:C.amberPale, normal:C.greenPale };
// const PLAB   = { critical:"Critical",urgent:"Urgent",    normal:"Normal"    };
// const DEPTS  = ["General OPD","Cardiology","Orthopaedics","Paediatrics","ENT","Neurology","Dermatology","Radiology"];

// const API = axios.create({ baseURL: import.meta.env.VITE_API_URL || "" });
// API.interceptors.request.use(cfg => {
//   const t = localStorage.getItem("staffToken");
//   if (t) cfg.headers.Authorization = `Bearer ${t}`;
//   return cfg;
// });
// API.interceptors.response.use(r => r, err => {
//   if (err.response?.status === 401) {
//     localStorage.removeItem("staffToken");
//     localStorage.removeItem("staffUser");
//     window.location.href = "/login";
//   }
//   return Promise.reject(err);
// });

// const INIT_COUNTERS = [
//   { id:1, name:"Counter 1", doctor:"Dr. Mehta",  dept:"General OPD",  open:true,  patient:null, remaining:0 },
//   { id:2, name:"Counter 2", doctor:"Dr. Sharma", dept:"Cardiology",   open:true,  patient:null, remaining:0 },
//   { id:3, name:"Counter 3", doctor:"Dr. Kapoor", dept:"Orthopaedics", open:true,  patient:null, remaining:0 },
//   { id:4, name:"Counter 4", doctor:"Dr. Pillai", dept:"ENT",          open:false, patient:null, remaining:0 },
// ];
// const INIT_DOCTORS = [
//   { id:1, name:"Dr. Mehta",  dept:"General OPD",  status:"available", seen:14 },
//   { id:2, name:"Dr. Sharma", dept:"Cardiology",   status:"busy",      seen:8  },
//   { id:3, name:"Dr. Kapoor", dept:"Orthopaedics", status:"available", seen:11 },
//   { id:4, name:"Dr. Pillai", dept:"ENT",          status:"break",     seen:6  },
//   { id:5, name:"Dr. Nair",   dept:"Paediatrics",  status:"available", seen:9  },
// ];

// function waitMin(ts) {
//   const d = Math.floor((Date.now() - new Date(ts).getTime()) / 60000);
//   return isNaN(d) ? 0 : d;
// }
// function errMsg(err) {
//   return err?.response?.data?.message || err?.message || "Server error";
// }

// function PBadge({ p }) {
//   return <span style={{ fontFamily:M, fontSize:10, fontWeight:700, letterSpacing:"0.05em", padding:"2px 8px", borderRadius:4, background:PBG[p], color:PCOL[p], border:`1px solid ${PCOL[p]}30` }}>{PLAB[p]}</span>;
// }

// function Metric({ label, value, accent, icon, loading }) {
//   return (
//     <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:14, padding:"18px 20px", position:"relative", overflow:"hidden" }}>
//       <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:accent||C.blue, borderRadius:"14px 14px 0 0" }} />
//       <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
//         <div>
//           <div style={{ fontSize:11, fontFamily:M, color:C.textMute, letterSpacing:"0.07em", marginBottom:8 }}>{label}</div>
//           {loading
//             ? <div style={{ width:60, height:26, background:C.border, borderRadius:6, animation:"mq-pulse 1.2s ease infinite" }} />
//             : <div style={{ fontSize:26, fontWeight:700, fontFamily:M, color:accent||C.text, letterSpacing:"-0.04em", lineHeight:1 }}>{value}</div>
//           }
//         </div>
//         <span style={{ fontSize:22, opacity:0.22 }}>{icon}</span>
//       </div>
//     </div>
//   );
// }

// function Toast({ msg, ok }) {
//   return msg ? (
//     <div style={{ position:"fixed", bottom:24, right:24, zIndex:9999, padding:"12px 20px", borderRadius:10, fontFamily:M, fontSize:13, background:ok?C.greenPale:C.redPale, border:`1px solid ${ok?C.green:C.red}40`, color:ok?C.green:C.red }}>
//       {ok ? "✓ " : "✕ "}{msg}
//     </div>
//   ) : null;
// }

// function Spinner() {
//   return <span style={{ display:"inline-block", width:14, height:14, border:"2px solid rgba(255,255,255,0.35)", borderTopColor:"#fff", borderRadius:"50%", animation:"mq-spin 0.8s linear infinite" }} />;
// }

// function Panel({ title, sub, right, children }) {
//   return (
//     <div>
//       <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:20 }}>
//         <div>
//           <h2 style={{ fontSize:22, fontWeight:700, fontFamily:D, color:C.text, margin:"0 0 4px", letterSpacing:"-0.03em" }}>{title}</h2>
//           {sub && <p style={{ color:C.textMid, fontSize:14, margin:0, fontFamily:B }}>{sub}</p>}
//         </div>
//         {right}
//       </div>
//       {children}
//     </div>
//   );
// }

// const TABS = [
//   { id:"queue",     label:"Live Queue", icon:"⚡" },
//   { id:"counters",  label:"Counters",   icon:"🖥"  },
//   { id:"priority",  label:"Triage",     icon:"🔺" },
//   { id:"analytics", label:"Analytics",  icon:"📊" },
//   { id:"staff",     label:"Staff",      icon:"👥" },
//   { id:"broadcast", label:"Broadcast",  icon:"📢" },
// ];

// function LiveQueue({ queue, loading, onCall, onRemove, callingId, removingId }) {
//   const [filter, setFilter] = useState("all");
//   const [search, setSearch] = useState("");
//   const shown = queue.filter(p =>
//     (filter==="all"||p.priority===filter) &&
//     (!search||p.name.toLowerCase().includes(search.toLowerCase())||p.token.toLowerCase().includes(search.toLowerCase()))
//   );
//   return (
//     <Panel title="Live Queue" sub={`${queue.length} patients waiting — priority sorted`}
//       right={<span style={{ fontFamily:M, fontSize:11, color:C.green, background:C.greenPale, border:`1px solid ${C.green}30`, padding:"4px 10px", borderRadius:99 }}>● LIVE</span>}>
//       <div style={{ display:"flex", gap:8, marginBottom:16, flexWrap:"wrap" }}>
//         <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search name or token…"
//           style={{ flex:1, minWidth:180, padding:"9px 14px", borderRadius:9, fontSize:13, fontFamily:M, background:C.surface, border:`1px solid ${C.border}`, color:C.text, outline:"none" }} />
//         {["all","critical","urgent","normal"].map(f=>(
//           <button key={f} onClick={()=>setFilter(f)} style={{ padding:"9px 14px", borderRadius:9, cursor:"pointer", fontFamily:M, fontSize:11, fontWeight:700, letterSpacing:"0.04em", background:filter===f?(f==="all"?C.blue:PCOL[f]):C.surface, color:filter===f?"#fff":C.textMid, border:`1px solid ${filter===f?(f==="all"?C.blue:PCOL[f]):C.border}` }}>{f==="all"?"ALL":PLAB[f]}</button>
//         ))}
//       </div>
//       <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:14, overflow:"hidden" }}>
//         <div style={{ display:"grid", gridTemplateColumns:"36px 1fr 110px 120px 60px 90px 150px", padding:"9px 16px", background:C.surface2, gap:10, borderBottom:`1px solid ${C.border}` }}>
//           {["#","Patient","Token","Dept","Wait","Priority","Action"].map(h=>(
//             <div key={h} style={{ fontSize:10, fontFamily:M, color:C.textMute, letterSpacing:"0.06em" }}>{h}</div>
//           ))}
//         </div>
//         {loading ? (
//           Array.from({length:4}).map((_,i)=>(
//             <div key={i} style={{ display:"grid", gridTemplateColumns:"36px 1fr 110px 120px 60px 90px 150px", padding:"14px 16px", gap:10, alignItems:"center", borderBottom:`1px solid ${C.border}` }}>
//               {Array.from({length:7}).map((_,j)=>(
//                 <div key={j} style={{ height:14, background:C.border, borderRadius:4, animation:"mq-pulse 1.2s ease infinite", animationDelay:`${j*0.08}s` }} />
//               ))}
//             </div>
//           ))
//         ) : shown.length===0 ? (
//           <div style={{ padding:36, textAlign:"center", color:C.textMute, fontFamily:M, fontSize:13 }}>No patients match this filter.</div>
//         ) : shown.map((p,i)=>{
//           const pid=p._id||p.id;
//           const isCalling=callingId===pid;
//           const isRemoving=removingId===pid;
//           return (
//             <div key={pid} style={{ display:"grid", gridTemplateColumns:"36px 1fr 110px 120px 60px 90px 150px", padding:"11px 16px", gap:10, alignItems:"center", borderBottom:`1px solid ${C.border}`, background:p.priority==="critical"?"rgba(220,38,38,0.03)":"transparent", opacity:isRemoving?0.4:1, transition:"opacity 0.3s" }}>
//               <div style={{ fontFamily:M, fontSize:12, color:C.textMute }}>{i+1}</div>
//               <div>
//                 <div style={{ fontSize:13, fontWeight:600, color:C.text, fontFamily:D }}>{p.name}</div>
//                 <div style={{ fontSize:11, color:C.textMute, fontFamily:M }}>Age {p.age}</div>
//               </div>
//               <div style={{ fontFamily:M, fontSize:13, fontWeight:700, color:C.blue }}>{p.token}</div>
//               <div style={{ fontSize:12, color:C.textMid, fontFamily:M }}>{(p.dept||"").split(" ")[0]}</div>
//               <div style={{ fontFamily:M, fontSize:12, color:waitMin(p.arrivedAt)>20?C.red:C.textMid }}>{waitMin(p.arrivedAt)}m</div>
//               <PBadge p={p.priority} />
//               <div style={{ display:"flex", gap:5 }}>
//                 <button onClick={()=>onCall(p)} disabled={isCalling||isRemoving}
//                   style={{ padding:"5px 11px", borderRadius:7, border:"none", background:isCalling?C.bluePale:C.blue, color:isCalling?C.blue:"#fff", fontFamily:M, fontSize:11, fontWeight:700, cursor:isCalling?"not-allowed":"pointer", display:"flex", alignItems:"center", gap:5 }}>
//                   {isCalling?<><Spinner/>Calling</>:"Call →"}
//                 </button>
//                 <button onClick={()=>onRemove(pid)} disabled={isRemoving||isCalling}
//                   style={{ padding:"5px 8px", borderRadius:7, background:C.redPale, border:`1px solid ${C.red}25`, color:C.red, fontFamily:M, fontSize:11, cursor:isRemoving?"not-allowed":"pointer" }}>
//                   {isRemoving?"…":"✕"}
//                 </button>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </Panel>
//   );
// }

// function Counters({ counters, queue, onToggle, onCallNext, onComplete, callingCid, completingCid }) {
//   return (
//     <Panel title="Counters" sub="Control counters and manage patient flow">
//       <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:14 }}>
//         {counters.map(c=>(
//           <div key={c.id} style={{ background:C.surface, border:`1.5px solid ${c.open?(c.patient?C.amber:C.green):C.border}`, borderRadius:16, overflow:"hidden", transition:"border-color 0.3s" }}>
//             <div style={{ padding:"14px 18px", background:c.open?C.surface2:C.bg, borderBottom:`1px solid ${C.border}`, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
//               <div>
//                 <div style={{ fontSize:14, fontWeight:700, fontFamily:D, color:C.text }}>{c.name}</div>
//                 <div style={{ fontSize:12, color:C.textMid, fontFamily:M, marginTop:1 }}>{c.doctor}</div>
//               </div>
//               <button onClick={()=>onToggle(c.id)} style={{ padding:"4px 12px", borderRadius:7, border:`1px solid ${c.open?C.green+"30":C.red+"30"}`, cursor:"pointer", fontFamily:M, fontSize:10, fontWeight:700, background:c.open?C.greenPale:C.redPale, color:c.open?C.green:C.red }}>
//                 {c.open?"● OPEN":"● CLOSED"}
//               </button>
//             </div>
//             <div style={{ padding:18 }}>
//               {c.patient ? (
//                 <>
//                   <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
//                     <div>
//                       <div style={{ fontSize:13, fontWeight:700, color:C.text, fontFamily:D }}>{c.patient.name}</div>
//                       <div style={{ fontSize:11, color:C.textMute, fontFamily:M, marginTop:2 }}>{c.patient.token} · {c.patient.dept}</div>
//                     </div>
//                     <PBadge p={c.patient.priority} />
//                   </div>
//                   <div style={{ marginBottom:14 }}>
//                     <div style={{ height:5, background:C.bg, borderRadius:3, overflow:"hidden" }}>
//                       <div style={{ height:"100%", borderRadius:3, background:C.amber, width:`${Math.min(100,Math.round((1-c.remaining/(c.patient.serviceTime||5))*100))}%`, transition:"width 1s ease" }} />
//                     </div>
//                     <div style={{ fontSize:11, color:C.textMute, fontFamily:M, marginTop:4 }}>{c.remaining} min remaining</div>
//                   </div>
//                   <button onClick={()=>onComplete(c.id, c.patient._id||c.patient.id)} disabled={completingCid===c.id}
//                     style={{ width:"100%", padding:"9px 0", borderRadius:9, border:`1px solid ${C.green}30`, background:C.greenPale, color:C.green, fontFamily:D, fontSize:13, fontWeight:700, cursor:completingCid===c.id?"not-allowed":"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
//                     {completingCid===c.id?<><Spinner/>Completing…</>:"✓ Mark complete"}
//                   </button>
//                 </>
//               ):(
//                 <>
//                   <div style={{ fontSize:13, color:C.textMute, fontFamily:M, textAlign:"center", padding:"10px 0 14px" }}>{c.open?"Counter available":"Counter is closed"}</div>
//                   {c.open&&(
//                     <button onClick={()=>onCallNext(c.id,c.dept)} disabled={!queue.length||callingCid===c.id}
//                       style={{ width:"100%", padding:"9px 0", borderRadius:9, border:"none", background:queue.length&&callingCid!==c.id?C.blue:C.bg, color:queue.length&&callingCid!==c.id?"#fff":C.textMute, fontFamily:D, fontSize:13, fontWeight:700, cursor:queue.length&&callingCid!==c.id?"pointer":"not-allowed", display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
//                       {callingCid===c.id?<><Spinner/>Calling next…</>:queue.length?"Call Next":"Queue empty"}
//                     </button>
//                   )}
//                 </>
//               )}
//             </div>
//             <div style={{ padding:"8px 18px", borderTop:`1px solid ${C.border}`, fontSize:10, fontFamily:M, color:C.textMute, letterSpacing:"0.05em" }}>DEPT: {c.dept.toUpperCase()}</div>
//           </div>
//         ))}
//       </div>
//     </Panel>
//   );
// }

// function Triage({ queue, onChange }) {
//   const [sel,sel_set]=useState(null);
//   const [np,np_set]=useState("");
//   const [note,note_set]=useState("");
//   const [log,log_set]=useState([]);
//   const [applying,applying_set]=useState(false);
//   async function apply(){
//     if(!sel||!np||applying) return;
//     applying_set(true);
//     try{
//       await onChange(sel._id||sel.id,np,note);
//       log_set(l=>[{time:new Date().toLocaleTimeString("en-IN"),token:sel.token,from:sel.priority,to:np,note},...l].slice(0,12));
//       sel_set(null);np_set("");note_set("");
//     }finally{applying_set(false);}
//   }
//   return (
//     <Panel title="Priority Triage" sub="Manually reassign patient priority levels">
//       <div style={{ display:"grid", gridTemplateColumns:"1fr 300px", gap:20 }}>
//         <div>
//           {["critical","urgent","normal"].map(prio=>{
//             const pts=queue.filter(p=>p.priority===prio);
//             return(
//               <div key={prio} style={{ marginBottom:18 }}>
//                 <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
//                   <div style={{ width:8,height:8,borderRadius:"50%",background:PCOL[prio] }}/>
//                   <span style={{ fontFamily:M,fontSize:11,color:PCOL[prio],fontWeight:700,letterSpacing:"0.06em" }}>{PLAB[prio].toUpperCase()}</span>
//                   <span style={{ fontFamily:M,fontSize:11,color:C.textMute }}>({pts.length})</span>
//                 </div>
//                 {pts.length===0?(
//                   <div style={{ padding:"12px 16px",background:C.surface,border:`1px solid ${C.border}`,borderRadius:10,fontSize:12,color:C.textMute,fontFamily:M }}>No {prio} patients</div>
//                 ):pts.map(p=>{
//                   const pid=p._id||p.id;
//                   const selId=sel?._id||sel?.id;
//                   return(
//                     <div key={pid} onClick={()=>{sel_set(p);np_set(p.priority);}} style={{ display:"flex",alignItems:"center",gap:12,padding:"11px 16px",borderRadius:10,marginBottom:6,background:selId===pid?PBG[prio]:C.surface,border:`1.5px solid ${selId===pid?PCOL[prio]+"55":C.border}`,cursor:"pointer",transition:"all 0.15s" }}>
//                       <div style={{ width:34,height:34,borderRadius:8,background:PBG[prio],display:"flex",alignItems:"center",justifyContent:"center",fontFamily:M,fontSize:11,fontWeight:700,color:PCOL[prio],flexShrink:0 }}>{p.token.split("-")[0]}</div>
//                       <div style={{ flex:1 }}>
//                         <div style={{ fontSize:13,fontWeight:600,color:C.text,fontFamily:D }}>{p.name}</div>
//                         <div style={{ fontSize:11,color:C.textMute,fontFamily:M }}>{p.token} · {waitMin(p.arrivedAt)}m wait</div>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             );
//           })}
//         </div>
//         <div style={{ position:"sticky",top:20 }}>
//           <div style={{ background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:20,marginBottom:12 }}>
//             <div style={{ fontSize:10,fontFamily:M,color:C.textMute,letterSpacing:"0.08em",marginBottom:14 }}>TRIAGE EDITOR</div>
//             {sel?(
//               <>
//                 <div style={{ background:C.surface2,borderRadius:10,padding:"12px 14px",marginBottom:16 }}>
//                   <div style={{ fontSize:14,fontWeight:700,color:C.text,fontFamily:D }}>{sel.name}</div>
//                   <div style={{ fontSize:12,color:C.textMid,fontFamily:M,marginTop:2 }}>{sel.token} · Age {sel.age}</div>
//                   <div style={{ marginTop:8 }}><PBadge p={sel.priority}/></div>
//                 </div>
//                 <div style={{ marginBottom:14 }}>
//                   <div style={{ fontSize:10,fontFamily:M,color:C.textMute,letterSpacing:"0.06em",marginBottom:8 }}>REASSIGN TO</div>
//                   {["critical","urgent","normal"].map(prio=>(
//                     <button key={prio} onClick={()=>np_set(prio)} style={{ width:"100%",padding:"9px 14px",borderRadius:9,marginBottom:6,border:`1.5px solid ${np===prio?PCOL[prio]:C.border}`,background:np===prio?PBG[prio]:"transparent",color:np===prio?PCOL[prio]:C.textMid,fontFamily:M,fontSize:12,fontWeight:700,cursor:"pointer",textAlign:"left",display:"flex",alignItems:"center",gap:8 }}>
//                       <div style={{ width:7,height:7,borderRadius:"50%",background:PCOL[prio] }}/>{PLAB[prio]}
//                     </button>
//                   ))}
//                 </div>
//                 <textarea value={note} onChange={e=>note_set(e.target.value)} rows={2} placeholder="Clinical note (optional)…"
//                   style={{ width:"100%",padding:"9px 12px",borderRadius:9,marginBottom:12,background:C.surface2,border:`1px solid ${C.border}`,color:C.text,fontFamily:B,fontSize:13,resize:"none",outline:"none",boxSizing:"border-box" }}/>
//                 <button onClick={apply} disabled={!np||applying} style={{ width:"100%",padding:"10px 0",borderRadius:10,border:"none",background:applying?C.bluePale:C.blue,color:applying?C.blue:"#fff",fontFamily:D,fontSize:14,fontWeight:700,cursor:applying?"not-allowed":"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:6 }}>
//                   {applying?<><Spinner/>Applying…</>:"Apply change"}
//                 </button>
//               </>
//             ):(
//               <div style={{ textAlign:"center",padding:"28px 0",color:C.textMute,fontFamily:M,fontSize:12 }}>Select a patient to reassign priority</div>
//             )}
//           </div>
//           {log.length>0&&(
//             <div style={{ background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:16 }}>
//               <div style={{ fontSize:10,fontFamily:M,color:C.textMute,letterSpacing:"0.07em",marginBottom:10 }}>CHANGE LOG</div>
//               {log.slice(0,5).map((l,i)=>(
//                 <div key={i} style={{ fontSize:11,fontFamily:M,color:C.textMid,padding:"5px 0",borderBottom:`1px solid ${C.border}` }}>
//                   <span style={{ color:C.blue }}>{l.time}</span> · {l.token} · <span style={{ color:PCOL[l.from] }}>{l.from}</span>→<span style={{ color:PCOL[l.to] }}>{l.to}</span>
//                   {l.note&&<span style={{ color:C.textMute }}> · {l.note}</span>}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </Panel>
//   );
// }

// function Analytics() {
//   const [data,setData]=useState(null);
//   const [loading,setLoading]=useState(true);
//   useEffect(()=>{
//     let cancelled=false;
//     async function load(){
//       setLoading(true);
//       try{
//         const res=await API.get("/api/queue/analytics");
//         if(!cancelled)setData(res.data);
//       }catch{
//         if(!cancelled)setData({
//           served:0,avgWait:"—",peakHour:"—",efficiency:"—",
//           hourly:Array.from({length:10},(_,i)=>({h:`${8+i}h`,arr:Math.floor(Math.random()*16+3),srvd:Math.floor(Math.random()*14+2)})),
//           deptLoad:DEPTS.map(d=>({d,v:Math.floor(Math.random()*80+10)})),
//         });
//       }finally{if(!cancelled)setLoading(false);}
//     }
//     load();
//     const id=setInterval(load,30000);
//     return()=>{cancelled=true;clearInterval(id);};
//   },[]);
//   const maxV=data?Math.max(...data.hourly.map(h=>h.arr),1):1;
//   return (
//     <Panel title="Analytics" sub="Today's performance — wait times, throughput, peak hours">
//       <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:20 }}>
//         <Metric label="PATIENTS SERVED" value={data?.served??"…"} accent={C.green}  icon="✓"  loading={loading}/>
//         <Metric label="AVG WAIT TIME"   value={data?.avgWait??"—"} accent={C.blue}  icon="⏱"  loading={loading}/>
//         <Metric label="PEAK HOUR"       value={data?.peakHour??"—"} accent={C.amber} icon="📈" loading={loading}/>
//         <Metric label="EFFICIENCY"      value={data?.efficiency??"—"} accent={C.green} icon="⚡" loading={loading}/>
//       </div>
//       <div style={{ background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:"20px 24px",marginBottom:14 }}>
//         <div style={{ fontSize:11,fontFamily:M,color:C.textMute,letterSpacing:"0.07em",marginBottom:18 }}>HOURLY ARRIVALS VS SERVED</div>
//         <div style={{ display:"flex",alignItems:"flex-end",gap:6,height:140 }}>
//           {(data?.hourly||Array.from({length:10},(_,i)=>({h:`${8+i}h`,arr:0,srvd:0}))).map((h,i)=>(
//             <div key={i} style={{ flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3 }}>
//               <div style={{ width:"100%",display:"flex",gap:2,alignItems:"flex-end",height:120 }}>
//                 <div style={{ flex:1,background:C.blue,borderRadius:"3px 3px 0 0",opacity:0.75,height:`${Math.max(4,Math.round((h.arr/maxV)*120))}px` }}/>
//                 <div style={{ flex:1,background:C.green,borderRadius:"3px 3px 0 0",opacity:0.8,height:`${Math.max(4,Math.round((h.srvd/maxV)*120))}px` }}/>
//               </div>
//               <div style={{ fontSize:9,fontFamily:M,color:C.textMute }}>{h.h}</div>
//             </div>
//           ))}
//         </div>
//         <div style={{ display:"flex",gap:20,marginTop:12,fontSize:11,fontFamily:M,color:C.textMid }}>
//           <span><span style={{ display:"inline-block",width:10,height:10,borderRadius:2,background:C.blue,marginRight:5 }}/>Arrivals</span>
//           <span><span style={{ display:"inline-block",width:10,height:10,borderRadius:2,background:C.green,marginRight:5 }}/>Served</span>
//         </div>
//       </div>
//       <div style={{ background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:"20px 24px" }}>
//         <div style={{ fontSize:11,fontFamily:M,color:C.textMute,letterSpacing:"0.07em",marginBottom:18 }}>DEPARTMENT LOAD</div>
//         <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px 32px" }}>
//           {(data?.deptLoad||DEPTS.map(d=>({d,v:0}))).map((dl,i)=>{
//             const col=dl.v>70?C.red:dl.v>45?C.amber:C.green;
//             return(
//               <div key={i}>
//                 <div style={{ display:"flex",justifyContent:"space-between",marginBottom:5 }}>
//                   <span style={{ fontSize:12,color:C.textMid,fontFamily:M }}>{dl.d}</span>
//                   <span style={{ fontSize:12,fontFamily:M,color:col,fontWeight:700 }}>{dl.v}%</span>
//                 </div>
//                 <div style={{ height:5,background:C.bg,borderRadius:3,overflow:"hidden" }}>
//                   <div style={{ height:"100%",borderRadius:3,background:col,width:`${dl.v}%`,transition:"width 0.8s" }}/>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </Panel>
//   );
// }

// function Staff() {
//   const [doctors,setDoctors]=useState([]);
//   const [loading,setLoading]=useState(true);
//   const [showAdd,setShowAdd]=useState(false);
//   const [saving,setSaving]=useState(false);
//   const [deletingId,setDel]=useState(null);
//   const [newDoc,setNewDoc]=useState({name:"",dept:"General OPD",role:"doctor"});
//   const [toast,setToast]=useState({msg:"",ok:true});
//   function showT(msg,ok=true){setToast({msg,ok});setTimeout(()=>setToast({msg:"",ok:true}),3000);}
//   useEffect(()=>{
//     let c=false;
//     async function load(){
//       try{const res=await API.get("/api/staff");if(!c)setDoctors(res.data);}
//       catch{if(!c)setDoctors([...INIT_DOCTORS]);}
//       finally{if(!c)setLoading(false);}
//     }
//     load();return()=>{c=true;};
//   },[]);
//   async function setStatus(id,status){
//     const prev=doctors;
//     setDoctors(ds=>ds.map(d=>(d._id||d.id)===id?{...d,status}:d));
//     try{await API.put(`/api/staff/${id}/status`,{status});showT(`Status → ${status}`);}
//     catch(err){setDoctors(prev);showT(errMsg(err),false);}
//   }
//   async function addDoctor(){
//     if(!newDoc.name.trim())return;
//     setSaving(true);
//     try{const res=await API.post("/api/staff",newDoc);setDoctors(ds=>[...ds,res.data]);setNewDoc({name:"",dept:"General OPD",role:"doctor"});setShowAdd(false);showT("Doctor added");}
//     catch(err){showT(errMsg(err),false);}
//     finally{setSaving(false);}
//   }
//   async function removeDoctor(id){
//     if(!window.confirm("Remove this staff member?"))return;
//     setDel(id);
//     try{await API.delete(`/api/staff/${id}`);setDoctors(ds=>ds.filter(d=>(d._id||d.id)!==id));showT("Staff removed");}
//     catch(err){showT(errMsg(err),false);}
//     finally{setDel(null);}
//   }
//   const SC={available:C.green,busy:C.amber,break:C.textMute};
//   const SB={available:C.greenPale,busy:C.amberPale,break:C.bg};
//   return(
//     <>
//       <Toast msg={toast.msg} ok={toast.ok}/>
//       <Panel title="Staff Management" sub="Doctors, roles and availability status"
//         right={<button onClick={()=>setShowAdd(s=>!s)} style={{ padding:"8px 18px",borderRadius:9,border:"none",background:C.blue,color:"#fff",fontFamily:D,fontSize:13,fontWeight:700,cursor:"pointer" }}>+ Add doctor</button>}>
//         {showAdd&&(
//           <div style={{ background:C.surface,border:`1px solid ${C.border2}`,borderRadius:14,padding:20,marginBottom:20 }}>
//             <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr auto",gap:10,alignItems:"flex-end" }}>
//               {[["name","Full name"],["dept","Department"]].map(([f,ph])=>(
//                 <div key={f}>
//                   <div style={{ fontSize:10,fontFamily:M,color:C.textMute,marginBottom:5,letterSpacing:"0.05em" }}>{ph.toUpperCase()}</div>
//                   {f==="dept"?(
//                     <select value={newDoc[f]} onChange={e=>setNewDoc(p=>({...p,[f]:e.target.value}))} style={{ width:"100%",padding:"9px 12px",borderRadius:8,fontSize:13,fontFamily:M,background:C.surface2,border:`1px solid ${C.border}`,color:C.text,outline:"none" }}>
//                       {DEPTS.map(d=><option key={d}>{d}</option>)}
//                     </select>
//                   ):(
//                     <input value={newDoc[f]} onChange={e=>setNewDoc(p=>({...p,[f]:e.target.value}))} placeholder={ph} style={{ width:"100%",padding:"9px 12px",borderRadius:8,fontSize:13,fontFamily:M,background:C.surface2,border:`1px solid ${C.border}`,color:C.text,outline:"none",boxSizing:"border-box" }}/>
//                   )}
//                 </div>
//               ))}
//               <div>
//                 <div style={{ fontSize:10,fontFamily:M,color:C.textMute,marginBottom:5,letterSpacing:"0.05em" }}>ROLE</div>
//                 <select value={newDoc.role} onChange={e=>setNewDoc(p=>({...p,role:e.target.value}))} style={{ width:"100%",padding:"9px 12px",borderRadius:8,fontSize:13,fontFamily:M,background:C.surface2,border:`1px solid ${C.border}`,color:C.text,outline:"none" }}>
//                   {["doctor","nurse","receptionist"].map(r=><option key={r}>{r}</option>)}
//                 </select>
//               </div>
//               <button onClick={addDoctor} disabled={saving} style={{ padding:"9px 18px",borderRadius:8,border:"none",background:saving?C.bluePale:C.green,color:saving?C.blue:"#fff",fontFamily:D,fontSize:13,fontWeight:700,cursor:saving?"not-allowed":"pointer",display:"flex",alignItems:"center",gap:6 }}>
//                 {saving?<><Spinner/>Saving…</>:"Save"}
//               </button>
//             </div>
//           </div>
//         )}
//         {loading?(
//           <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:12 }}>
//             {Array.from({length:4}).map((_,i)=>(
//               <div key={i} style={{ height:180,background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,animation:"mq-pulse 1.2s ease infinite" }}/>
//             ))}
//           </div>
//         ):(
//           <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:12 }}>
//             {doctors.map(d=>{
//               const did=d._id||d.id;
//               return(
//                 <div key={did} style={{ background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:"18px 20px",opacity:deletingId===did?0.4:1,transition:"opacity 0.3s" }}>
//                   <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14 }}>
//                     <div style={{ display:"flex",alignItems:"center",gap:10 }}>
//                       <div style={{ width:38,height:38,borderRadius:10,background:C.bluePale,border:`1px solid ${C.border2}`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:M,fontSize:14,fontWeight:700,color:C.blue }}>
//                         {d.name.split(" ").pop()[0]}
//                       </div>
//                       <div>
//                         <div style={{ fontSize:14,fontWeight:700,color:C.text,fontFamily:D }}>{d.name}</div>
//                         <div style={{ fontSize:11,color:C.textMid,fontFamily:M }}>{d.dept}</div>
//                       </div>
//                     </div>
//                     <div style={{ display:"flex",alignItems:"center",gap:6 }}>
//                       <span style={{ fontFamily:M,fontSize:9,fontWeight:700,letterSpacing:"0.06em",padding:"3px 8px",borderRadius:99,background:SB[d.status],color:SC[d.status],border:`1px solid ${SC[d.status]}30` }}>{d.status?.toUpperCase()}</span>
//                       <button onClick={()=>removeDoctor(did)} disabled={deletingId===did} style={{ width:22,height:22,borderRadius:"50%",border:"none",background:C.redPale,color:C.red,fontFamily:M,fontSize:11,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center" }}>✕</button>
//                     </div>
//                   </div>
//                   <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",background:C.surface2,borderRadius:8,padding:"8px 12px",marginBottom:14 }}>
//                     <span style={{ fontSize:11,color:C.textMid,fontFamily:M }}>Patients today</span>
//                     <span style={{ fontSize:16,fontWeight:700,fontFamily:M,color:C.text }}>{d.seen||0}</span>
//                   </div>
//                   <div style={{ display:"flex",gap:5 }}>
//                     {["available","busy","break"].map(s=>(
//                       <button key={s} onClick={()=>setStatus(did,s)} style={{ flex:1,padding:"6px 0",borderRadius:7,cursor:"pointer",fontFamily:M,fontSize:10,fontWeight:700,background:d.status===s?SB[s]:"transparent",color:d.status===s?SC[s]:C.textMute,border:`1px solid ${d.status===s?SC[s]+"40":C.border}` }}>{s}</button>
//                     ))}
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </Panel>
//     </>
//   );
// }

// function Broadcast() {
//   const socket=useSocket();
//   const [msg,setMsg]=useState("");
//   const [type,setType]=useState("info");
//   const [target,setTarget]=useState("all");
//   const [sent,setSent]=useState([]);
//   const [loading,setLoading]=useState(false);
//   const [fetching,setFetching]=useState(true);
//   const [toast,setToast]=useState({msg:"",ok:true});
//   function showT(m,ok=true){setToast({msg:m,ok});setTimeout(()=>setToast({msg:"",ok:true}),3000);}
//   useEffect(()=>{
//     async function load(){
//       try{const res=await API.get("/api/broadcast");setSent(res.data.slice(0,8));}
//       catch{}finally{setFetching(false);}
//     }
//     load();
//   },[]);
//   const TYPES=[{id:"info",col:C.blue,bg:C.bluePale,label:"Info"},{id:"warning",col:C.amber,bg:C.amberPale,label:"Warning"},{id:"urgent",col:C.red,bg:C.redPale,label:"Urgent"}];
//   const TEMPLATES=["Counter 2 is now open. Please proceed.","Temporary delay in Cardiology — thank you for your patience.","Please have your patient ID and prescription ready.","Emergency in progress. Please remain seated."];
//   const tc=TYPES.find(t=>t.id===type);
//   async function send(){
//     if(!msg.trim()||loading)return;
//     setLoading(true);
//     try{
//       const res=await API.post("/api/broadcast",{message:msg,type,target});
//       setSent(s=>[res.data,...s].slice(0,8));
//       if(socket)socket.emit("broadcast_alert",{message:msg,type,target});
//       setMsg("");showT("Broadcast sent");
//     }catch(err){showT(errMsg(err),false);}
//     finally{setLoading(false);}
//   }
//   return(
//     <>
//       <Toast msg={toast.msg} ok={toast.ok}/>
//       <Panel title="Broadcast Alerts" sub="Send real-time messages to waiting patients">
//         <div style={{ display:"grid",gridTemplateColumns:"1fr 340px",gap:20 }}>
//           <div style={{ background:C.surface,border:`1px solid ${C.border}`,borderRadius:16,padding:24 }}>
//             <div style={{ marginBottom:16 }}>
//               <div style={{ fontSize:11,fontFamily:M,color:C.textMute,letterSpacing:"0.07em",marginBottom:8 }}>ALERT TYPE</div>
//               <div style={{ display:"flex",gap:8 }}>
//                 {TYPES.map(t=>(
//                   <button key={t.id} onClick={()=>setType(t.id)} style={{ flex:1,padding:"9px 0",borderRadius:9,cursor:"pointer",fontFamily:M,fontSize:11,fontWeight:700,background:type===t.id?t.bg:"transparent",color:type===t.id?t.col:C.textMid,border:`1.5px solid ${type===t.id?t.col+"55":C.border}` }}>{t.label}</button>
//                 ))}
//               </div>
//             </div>
//             <div style={{ marginBottom:16 }}>
//               <div style={{ fontSize:11,fontFamily:M,color:C.textMute,letterSpacing:"0.07em",marginBottom:8 }}>SEND TO</div>
//               <select value={target} onChange={e=>setTarget(e.target.value)} style={{ width:"100%",padding:"10px 14px",borderRadius:9,fontSize:13,fontFamily:M,background:C.surface2,border:`1px solid ${C.border}`,color:C.text,outline:"none" }}>
//                 <option value="all">All waiting patients</option>
//                 {DEPTS.map(d=><option key={d} value={d}>{d} only</option>)}
//               </select>
//             </div>
//             <div style={{ marginBottom:14 }}>
//               <div style={{ fontSize:11,fontFamily:M,color:C.textMute,letterSpacing:"0.07em",marginBottom:8 }}>QUICK TEMPLATES</div>
//               <div style={{ display:"flex",flexDirection:"column",gap:5 }}>
//                 {TEMPLATES.map((t,i)=>(
//                   <button key={i} onClick={()=>setMsg(t)} style={{ padding:"8px 12px",borderRadius:8,border:`1px solid ${C.border}`,background:"transparent",color:C.textMid,fontFamily:B,fontSize:13,cursor:"pointer",textAlign:"left" }}>{t}</button>
//                 ))}
//               </div>
//             </div>
//             <div style={{ marginBottom:16 }}>
//               <div style={{ fontSize:11,fontFamily:M,color:C.textMute,letterSpacing:"0.07em",marginBottom:8 }}>MESSAGE</div>
//               <textarea value={msg} onChange={e=>setMsg(e.target.value.slice(0,300))} rows={3} placeholder="Type your message…"
//                 style={{ width:"100%",padding:"11px 14px",borderRadius:10,background:C.surface2,border:`1.5px solid ${msg?tc.col+"55":C.border}`,color:C.text,fontFamily:B,fontSize:14,resize:"none",outline:"none",boxSizing:"border-box",lineHeight:1.6 }}/>
//               <div style={{ fontSize:10,fontFamily:M,color:C.textMute,textAlign:"right",marginTop:3 }}>{msg.length}/300</div>
//             </div>
//             <button onClick={send} disabled={!msg.trim()||loading} style={{ width:"100%",padding:"12px 0",borderRadius:10,border:"none",background:msg.trim()?tc.col:C.bg,color:msg.trim()?"#fff":C.textMute,fontFamily:D,fontSize:15,fontWeight:700,cursor:msg.trim()?"pointer":"not-allowed",display:"flex",alignItems:"center",justifyContent:"center",gap:8 }}>
//               {loading?<><Spinner/>Sending…</>:"📢 Broadcast now"}
//             </button>
//           </div>
//           <div>
//             <div style={{ fontSize:11,fontFamily:M,color:C.textMute,letterSpacing:"0.07em",marginBottom:12 }}>SENT ALERTS</div>
//             {fetching?(
//               Array.from({length:3}).map((_,i)=>(
//                 <div key={i} style={{ height:64,borderRadius:10,background:C.surface,border:`1px solid ${C.border}`,marginBottom:8,animation:"mq-pulse 1.2s ease infinite" }}/>
//               ))
//             ):sent.length===0?(
//               <div style={{ padding:"32px 0",textAlign:"center",color:C.textMute,fontFamily:M,fontSize:12 }}>No alerts sent yet</div>
//             ):sent.map(s=>{
//               const tc2=TYPES.find(t=>t.id===s.type)||TYPES[0];
//               return(
//                 <div key={s._id||s.id||Math.random()} style={{ display:"flex",gap:10,padding:"12px 14px",borderRadius:10,marginBottom:8,background:tc2.bg,border:`1px solid ${tc2.col}30` }}>
//                   <div style={{ width:4,borderRadius:2,background:tc2.col,flexShrink:0 }}/>
//                   <div style={{ flex:1 }}>
//                     <div style={{ fontSize:13,color:C.text,fontFamily:B,lineHeight:1.5 }}>{s.message||s.msg}</div>
//                     <div style={{ fontSize:10,fontFamily:M,color:tc2.col,marginTop:4 }}>
//                       {s.createdAt?new Date(s.createdAt).toLocaleTimeString("en-IN"):s.time} · {s.target==="all"?"All":s.target}
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </Panel>
//     </>
//   );
// }

// export default function AdminDashboard() {
//   const navigate=useNavigate();
//   const socket=useSocket();
//   const [tab,setTab]=useState("queue");
//   const [queue,setQueue]=useState([]);
//   const [counters,setCounters]=useState([...INIT_COUNTERS]);
//   const [served,setServed]=useState(0);
//   const [qLoading,setQLoading]=useState(true);
//   const [callingId,setCallingId]=useState(null);
//   const [removingId,setRemovingId]=useState(null);
//   const [callingCid,setCallingCid]=useState(null);
//   const [completingCid,setCompletingCid]=useState(null);
//   const [toast,setToast]=useState({msg:"",ok:true});
//   const counterTimerRef=useRef(null);
//   const adminData=JSON.parse(localStorage.getItem("staffUser")||"{}");
//   const adminName=adminData.name||"Admin";

//   function showToast(msg,ok=true){setToast({msg,ok});setTimeout(()=>setToast({msg:"",ok:true}),3500);}

//   const fetchQueue=useCallback(async()=>{
//     try{
//       const res=await API.get("/api/queue/live");
//       const data=Array.isArray(res.data)?res.data:res.data.queue||[];
//       setQueue(data.sort((a,b)=>PORDER[a.priority]-PORDER[b.priority]));
//     }catch(err){console.error("Queue fetch failed:",errMsg(err));}
//     finally{setQLoading(false);}
//   },[]);

//   useEffect(()=>{fetchQueue();},[fetchQueue]);

//   useEffect(()=>{
//     if(!socket)return;
//     socket.on("queue_updated",()=>fetchQueue());
//     socket.on("patient_added",(patient)=>{
//       setQueue(q=>{
//         if(q.find(p=>(p._id||p.id)===(patient._id||patient.id)))return q;
//         return[...q,patient].sort((a,b)=>PORDER[a.priority]-PORDER[b.priority]);
//       });
//     });
//     socket.on("patient_called",({patientId})=>{setQueue(q=>q.filter(p=>(p._id||p.id)!==patientId));});
//     socket.on("patient_removed",({patientId})=>{setQueue(q=>q.filter(p=>(p._id||p.id)!==patientId));});
//     return()=>{socket.off("queue_updated");socket.off("patient_added");socket.off("patient_called");socket.off("patient_removed");};
//   },[socket,fetchQueue]);

//   useEffect(()=>{
//     counterTimerRef.current=setInterval(()=>{
//       setCounters(cs=>cs.map(c=>{
//         if(!c.open||!c.patient||c.remaining<=0)return c;
//         return{...c,remaining:c.remaining-1};
//       }));
//     },60000);
//     return()=>clearInterval(counterTimerRef.current);
//   },[]);

//   async function callPatient(patient){
//     const fc=counters.find(c=>c.open&&!c.patient);
//     if(!fc){showToast("No free counter available",false);return;}
//     const pid=patient._id||patient.id;
//     setCallingId(pid);
//     try{
//       const res=await API.put(`/api/queue/call/${pid}`);
//       const called=res.data.patient||patient;
//       setCounters(cs=>cs.map(c=>c.id===fc.id?{...c,patient:called,remaining:called.serviceTime||10}:c));
//       setQueue(q=>q.filter(p=>(p._id||p.id)!==pid));
//       showToast(`${patient.name} called to ${fc.name}`);
//     }catch(err){showToast(errMsg(err),false);}
//     finally{setCallingId(null);}
//   }

//   async function callNext(cid,dept){
//     setCallingCid(cid);
//     try{
//       const res=await API.put("/api/queue/call-next",{dept});
//       const np=res.data.patient;
//       setCounters(cs=>cs.map(c=>c.id===cid?{...c,patient:np,remaining:np.serviceTime||10}:c));
//       setQueue(q=>q.filter(p=>(p._id||p.id)!==(np._id||np.id)));
//       showToast(`${np.name} called to Counter ${cid}`);
//     }catch(err){showToast(errMsg(err),false);}
//     finally{setCallingCid(null);}
//   }

//   async function complete(cid,patientId){
//     setCompletingCid(cid);
//     try{
//       if(patientId)await API.put(`/api/queue/complete/${patientId}`);
//       setCounters(cs=>cs.map(c=>c.id===cid?{...c,patient:null,remaining:0}:c));
//       setServed(s=>s+1);
//       showToast("Patient marked as complete");
//     }catch(err){showToast(errMsg(err),false);}
//     finally{setCompletingCid(null);}
//   }

//   function toggleCounter(id){setCounters(cs=>cs.map(c=>c.id===id?{...c,open:!c.open}:c));}

//   async function changePrio(pid,np,note=""){
//     setQueue(q=>q.map(p=>(p._id||p.id)===pid?{...p,priority:np}:p).sort((a,b)=>PORDER[a.priority]-PORDER[b.priority]));
//     try{
//       await API.put(`/api/queue/priority/${pid}`,{priority:np,note});
//       showToast(`Priority updated to ${np}`);
//     }catch(err){
//       await fetchQueue();
//       showToast(errMsg(err),false);
//       throw err;
//     }
//   }

//   async function removePatient(pid){
//     setRemovingId(pid);
//     try{
//       await API.delete(`/api/queue/${pid}`);
//       setQueue(q=>q.filter(p=>(p._id||p.id)!==pid));
//       showToast("Patient removed from queue");
//     }catch(err){showToast(errMsg(err),false);}
//     finally{setRemovingId(null);}
//   }

//   const busyC=counters.filter(c=>c.patient).length;
//   const activeC=counters.filter(c=>c.open).length;

//   return(
//     <div style={{ minHeight:"100vh",background:C.bg,display:"flex",flexDirection:"column" }}>
//       <Toast msg={toast.msg} ok={toast.ok}/>
//       <nav style={{ display:"flex",alignItems:"center",justifyContent:"space-between",padding:"16px 32px",background:C.surface,borderBottom:`1px solid ${C.border}`,position:"sticky",top:0,zIndex:200 }}>
//         <a href="/" style={{ display:"flex",alignItems:"center",gap:10,textDecoration:"none" }}>
//           <div style={{ width:34,height:34,borderRadius:9,background:C.blue,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:16,fontFamily:M,fontWeight:700 }}>M</div>
//           <div>
//             <div style={{ fontSize:15,fontWeight:700,fontFamily:D,color:C.text,letterSpacing:"-0.02em" }}>MediQueue</div>
//             <div style={{ fontSize:9,fontFamily:M,color:C.textMute,letterSpacing:"0.08em" }}>ADMIN DASHBOARD</div>
//           </div>
//         </a>
//         <div style={{ display:"flex",gap:10,alignItems:"center" }}>
//           {[{l:"Queue",v:queue.length,c:queue.length>10?C.red:C.amber},{l:"Counters",v:`${busyC}/${activeC}`,c:C.blue},{l:"Served",v:served,c:C.green}].map((s,i)=>(
//             <div key={i} style={{ fontFamily:M,fontSize:12,background:C.surface2,border:`1px solid ${C.border}`,padding:"5px 12px",borderRadius:7,color:s.c }}>{s.l}: <strong>{s.v}</strong></div>
//           ))}
//           <div style={{ fontFamily:M,fontSize:11,color:C.green,background:C.greenPale,border:`1px solid ${C.green}30`,padding:"4px 10px",borderRadius:99 }}>● LIVE</div>
//           <div style={{ width:1,height:24,background:C.border,margin:"0 4px" }}/>
//           <span style={{ fontFamily:D,fontSize:13,color:C.textMid }}>Hi, <strong style={{ color:C.text }}>{adminName}</strong></span>
//           <button onClick={()=>{localStorage.removeItem("staffToken");localStorage.removeItem("staffUser");navigate("/login");}} style={{ padding:"7px 16px",borderRadius:7,border:`1.5px solid ${C.border}`,background:"transparent",color:C.textMid,fontFamily:D,fontSize:13,fontWeight:600,cursor:"pointer" }}>Logout</button>
//         </div>
//       </nav>
//       <div style={{ background:C.blue,paddingBottom:14 }}>
//         <div style={{ maxWidth:1300,margin:"0 auto",padding:"0 32px" }}>
//           <div style={{ display:"flex",gap:4,overflowX:"auto",paddingTop:14 }}>
//             {TABS.map(t=>(
//               <button key={t.id} onClick={()=>setTab(t.id)} style={{ padding:"10px 20px",borderRadius:"10px 10px 0 0",border:"none",cursor:"pointer",fontFamily:D,fontSize:13,fontWeight:600,whiteSpace:"nowrap",transition:"all 0.15s",background:tab===t.id?C.bg:"rgba(255,255,255,0.12)",color:tab===t.id?C.blue:"rgba(255,255,255,0.85)" }}>
//                 {t.icon} {t.label}
//                 {t.id==="queue"&&queue.length>0&&<span style={{ marginLeft:6,background:C.red,color:"#fff",fontSize:10,fontFamily:M,fontWeight:700,padding:"1px 6px",borderRadius:99 }}>{queue.length}</span>}
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>
//       <div style={{ flex:1,maxWidth:1300,margin:"0 auto",width:"100%",padding:"28px 32px 60px" }}>
//         {tab==="queue"     && <LiveQueue queue={queue} loading={qLoading} onCall={callPatient} onRemove={removePatient} callingId={callingId} removingId={removingId}/>}
//         {tab==="counters"  && <Counters counters={counters} queue={queue} onToggle={toggleCounter} onCallNext={callNext} onComplete={complete} callingCid={callingCid} completingCid={completingCid}/>}
//         {tab==="priority"  && <Triage queue={queue} onChange={changePrio}/>}
//         {tab==="analytics" && <Analytics/>}
//         {tab==="staff"     && <Staff/>}
//         {tab==="broadcast" && <Broadcast/>}
//       </div>
//       <footer style={{ textAlign:"center",padding:"18px 32px",borderTop:`1px solid ${C.border}`,background:C.surface,fontFamily:M,fontSize:12,color:C.textMute }}>
//         MediQueue Admin © {new Date().getFullYear()}
//       </footer>
//       <style>{`@keyframes mq-spin{to{transform:rotate(360deg)}}@keyframes mq-pulse{0%,100%{opacity:1}50%{opacity:0.45}}`}</style>
//     </div>
//   );
// }



import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useSocket } from "../contexts/SocketContext";

const C = {
  bg: "#f7f5f0", surface: "#ffffff", surface2: "#f0f4ff",
  blue: "#0e63bd", blueDeep: "#0a4fa0", bluePale: "#e8f0fb",
  border: "rgba(0,0,0,0.08)", border2: "rgba(14,99,189,0.18)",
  text: "#111827", textMid: "#4b5563", textMute: "#9ca3af",
  red: "#dc2626", redPale: "#fef2f2",
  amber: "#d97706", amberPale: "#fffbeb",
  green: "#059669", greenPale: "#ecfdf5",
};
const D = "'Playfair Display',Georgia,serif";
const M = "'DM Mono','Courier New',monospace";
const B = "Georgia,serif";
const PORDER = { critical:0, urgent:1, normal:2 };
const PCOL   = { critical:C.red,     urgent:C.amber,     normal:C.green     };
const PBG    = { critical:C.redPale, urgent:C.amberPale, normal:C.greenPale };
const PLAB   = { critical:"Critical",urgent:"Urgent",    normal:"Normal"    };
const DEPTS  = ["General OPD","Cardiology","Orthopaedics","Paediatrics","ENT","Neurology","Dermatology","Radiology"];

const API = axios.create({ baseURL: import.meta.env.VITE_API_URL || "" });
API.interceptors.request.use(cfg => {
  const t = localStorage.getItem("staffToken");
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});
API.interceptors.response.use(r => r, err => {
  if (err.response?.status === 401) {
    localStorage.removeItem("staffToken");
    localStorage.removeItem("staffUser");
    window.location.href = "/login";
  }
  return Promise.reject(err);
});

const INIT_COUNTERS = [
  { id:1, name:"Counter 1", doctor:"Dr. Mehta",  dept:"General OPD",  open:true,  patient:null, remaining:0 },
  { id:2, name:"Counter 2", doctor:"Dr. Sharma", dept:"Cardiology",   open:true,  patient:null, remaining:0 },
  { id:3, name:"Counter 3", doctor:"Dr. Kapoor", dept:"Orthopaedics", open:true,  patient:null, remaining:0 },
  { id:4, name:"Counter 4", doctor:"Dr. Pillai", dept:"ENT",          open:false, patient:null, remaining:0 },
];
const INIT_DOCTORS = [
  { id:1, name:"Dr. Mehta",  dept:"General OPD",  status:"available", seen:14 },
  { id:2, name:"Dr. Sharma", dept:"Cardiology",   status:"busy",      seen:8  },
  { id:3, name:"Dr. Kapoor", dept:"Orthopaedics", status:"available", seen:11 },
  { id:4, name:"Dr. Pillai", dept:"ENT",          status:"break",     seen:6  },
  { id:5, name:"Dr. Nair",   dept:"Paediatrics",  status:"available", seen:9  },
];

function waitMin(ts) {
  const d = Math.floor((Date.now() - new Date(ts).getTime()) / 60000);
  return isNaN(d) ? 0 : d;
}
function errMsg(err) {
  return err?.response?.data?.message || err?.message || "Server error";
}

function PBadge({ p }) {
  return <span style={{ fontFamily:M, fontSize:10, fontWeight:700, letterSpacing:"0.05em", padding:"2px 8px", borderRadius:4, background:PBG[p], color:PCOL[p], border:`1px solid ${PCOL[p]}30` }}>{PLAB[p]}</span>;
}

function Metric({ label, value, accent, icon, loading }) {
  return (
    <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:14, padding:"18px 20px", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:accent||C.blue, borderRadius:"14px 14px 0 0" }} />
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
        <div>
          <div style={{ fontSize:11, fontFamily:M, color:C.textMute, letterSpacing:"0.07em", marginBottom:8 }}>{label}</div>
          {loading
            ? <div style={{ width:60, height:26, background:C.border, borderRadius:6, animation:"mq-pulse 1.2s ease infinite" }} />
            : <div style={{ fontSize:26, fontWeight:700, fontFamily:M, color:accent||C.text, letterSpacing:"-0.04em", lineHeight:1 }}>{value}</div>
          }
        </div>
        <span style={{ fontSize:22, opacity:0.22 }}>{icon}</span>
      </div>
    </div>
  );
}

function Toast({ msg, ok }) {
  return msg ? (
    <div style={{ position:"fixed", bottom:24, right:24, zIndex:9999, padding:"12px 20px", borderRadius:10, fontFamily:M, fontSize:13, background:ok?C.greenPale:C.redPale, border:`1px solid ${ok?C.green:C.red}40`, color:ok?C.green:C.red }}>
      {ok ? "✓ " : "✕ "}{msg}
    </div>
  ) : null;
}

function Spinner() {
  return <span style={{ display:"inline-block", width:14, height:14, border:"2px solid rgba(255,255,255,0.35)", borderTopColor:"#fff", borderRadius:"50%", animation:"mq-spin 0.8s linear infinite" }} />;
}

function Panel({ title, sub, right, children }) {
  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:20 }}>
        <div>
          <h2 style={{ fontSize:22, fontWeight:700, fontFamily:D, color:C.text, margin:"0 0 4px", letterSpacing:"-0.03em" }}>{title}</h2>
          {sub && <p style={{ color:C.textMid, fontSize:14, margin:0, fontFamily:B }}>{sub}</p>}
        </div>
        {right}
      </div>
      {children}
    </div>
  );
}

const TABS = [
  { id:"queue",     label:"Live Queue", icon:"⚡" },
  { id:"counters",  label:"Counters",   icon:"🖥"  },
  { id:"priority",  label:"Triage",     icon:"🔺" },
  { id:"analytics", label:"Analytics",  icon:"📊" },
  { id:"staff",     label:"Staff",      icon:"👥" },
  { id:"broadcast", label:"Broadcast",  icon:"📢" },
];

function LiveQueue({ queue, loading, onCall, onRemove, callingId, removingId }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const shown = queue.filter(p =>
    (filter==="all"||p.priority===filter) &&
    (!search||p.name.toLowerCase().includes(search.toLowerCase())||p.token.toLowerCase().includes(search.toLowerCase()))
  );
  return (
    <Panel title="Live Queue" sub={`${queue.length} patients waiting — priority sorted`}
      right={<span style={{ fontFamily:M, fontSize:11, color:C.green, background:C.greenPale, border:`1px solid ${C.green}30`, padding:"4px 10px", borderRadius:99 }}>● LIVE</span>}>
      <div style={{ display:"flex", gap:8, marginBottom:16, flexWrap:"wrap" }}>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search name or token…"
          style={{ flex:1, minWidth:180, padding:"9px 14px", borderRadius:9, fontSize:13, fontFamily:M, background:C.surface, border:`1px solid ${C.border}`, color:C.text, outline:"none" }} />
        {["all","critical","urgent","normal"].map(f=>(
          <button key={f} onClick={()=>setFilter(f)} style={{ padding:"9px 14px", borderRadius:9, cursor:"pointer", fontFamily:M, fontSize:11, fontWeight:700, letterSpacing:"0.04em", background:filter===f?(f==="all"?C.blue:PCOL[f]):C.surface, color:filter===f?"#fff":C.textMid, border:`1px solid ${filter===f?(f==="all"?C.blue:PCOL[f]):C.border}` }}>{f==="all"?"ALL":PLAB[f]}</button>
        ))}
      </div>
      <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:14, overflow:"hidden" }}>
        <div style={{ display:"grid", gridTemplateColumns:"36px 1fr 110px 120px 60px 90px 150px", padding:"9px 16px", background:C.surface2, gap:10, borderBottom:`1px solid ${C.border}` }}>
          {["#","Patient","Token","Dept","Wait","Priority","Action"].map(h=>(
            <div key={h} style={{ fontSize:10, fontFamily:M, color:C.textMute, letterSpacing:"0.06em" }}>{h}</div>
          ))}
        </div>
        {loading ? (
          Array.from({length:4}).map((_,i)=>(
            <div key={i} style={{ display:"grid", gridTemplateColumns:"36px 1fr 110px 120px 60px 90px 150px", padding:"14px 16px", gap:10, alignItems:"center", borderBottom:`1px solid ${C.border}` }}>
              {Array.from({length:7}).map((_,j)=>(
                <div key={j} style={{ height:14, background:C.border, borderRadius:4, animation:"mq-pulse 1.2s ease infinite", animationDelay:`${j*0.08}s` }} />
              ))}
            </div>
          ))
        ) : shown.length===0 ? (
          <div style={{ padding:36, textAlign:"center", color:C.textMute, fontFamily:M, fontSize:13 }}>No patients match this filter.</div>
        ) : shown.map((p,i)=>{
          const pid=p._id||p.id;
          const isCalling=callingId===pid;
          const isRemoving=removingId===pid;
          return (
            <div key={pid} style={{ display:"grid", gridTemplateColumns:"36px 1fr 110px 120px 60px 90px 150px", padding:"11px 16px", gap:10, alignItems:"center", borderBottom:`1px solid ${C.border}`, background:p.priority==="critical"?"rgba(220,38,38,0.03)":"transparent", opacity:isRemoving?0.4:1, transition:"opacity 0.3s" }}>
              <div style={{ fontFamily:M, fontSize:12, color:C.textMute }}>{i+1}</div>
              <div>
                <div style={{ fontSize:13, fontWeight:600, color:C.text, fontFamily:D }}>{p.name}</div>
                <div style={{ fontSize:11, color:C.textMute, fontFamily:M }}>Age {p.age}</div>
              </div>
              <div style={{ fontFamily:M, fontSize:13, fontWeight:700, color:C.blue }}>{p.token}</div>
              <div style={{ fontSize:12, color:C.textMid, fontFamily:M }}>{(p.dept||"").split(" ")[0]}</div>
              <div style={{ fontFamily:M, fontSize:12, color:waitMin(p.arrivedAt)>20?C.red:C.textMid }}>{waitMin(p.arrivedAt)}m</div>
              <PBadge p={p.priority} />
              <div style={{ display:"flex", gap:5 }}>
                <button onClick={()=>onCall(p)} disabled={isCalling||isRemoving}
                  style={{ padding:"5px 11px", borderRadius:7, border:"none", background:isCalling?C.bluePale:C.blue, color:isCalling?C.blue:"#fff", fontFamily:M, fontSize:11, fontWeight:700, cursor:isCalling?"not-allowed":"pointer", display:"flex", alignItems:"center", gap:5 }}>
                  {isCalling?<><Spinner/>Calling</>:"Call →"}
                </button>
                <button onClick={()=>onRemove(pid)} disabled={isRemoving||isCalling}
                  style={{ padding:"5px 8px", borderRadius:7, background:C.redPale, border:`1px solid ${C.red}25`, color:C.red, fontFamily:M, fontSize:11, cursor:isRemoving?"not-allowed":"pointer" }}>
                  {isRemoving?"…":"✕"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

function Counters({ counters, queue, onToggle, onCallNext, onComplete, callingCid, completingCid }) {
  return (
    <Panel title="Counters" sub="Control counters and manage patient flow">
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:14 }}>
        {counters.map(c=>(
          <div key={c.id} style={{ background:C.surface, border:`1.5px solid ${c.open?(c.patient?C.amber:C.green):C.border}`, borderRadius:16, overflow:"hidden", transition:"border-color 0.3s" }}>
            <div style={{ padding:"14px 18px", background:c.open?C.surface2:C.bg, borderBottom:`1px solid ${C.border}`, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div>
                <div style={{ fontSize:14, fontWeight:700, fontFamily:D, color:C.text }}>{c.name}</div>
                <div style={{ fontSize:12, color:C.textMid, fontFamily:M, marginTop:1 }}>{c.doctor}</div>
              </div>
              <button onClick={()=>onToggle(c.id)} style={{ padding:"4px 12px", borderRadius:7, border:`1px solid ${c.open?C.green+"30":C.red+"30"}`, cursor:"pointer", fontFamily:M, fontSize:10, fontWeight:700, background:c.open?C.greenPale:C.redPale, color:c.open?C.green:C.red }}>
                {c.open?"● OPEN":"● CLOSED"}
              </button>
            </div>
            <div style={{ padding:18 }}>
              {c.patient ? (
                <>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
                    <div>
                      <div style={{ fontSize:13, fontWeight:700, color:C.text, fontFamily:D }}>{c.patient.name}</div>
                      <div style={{ fontSize:11, color:C.textMute, fontFamily:M, marginTop:2 }}>{c.patient.token} · {c.patient.dept}</div>
                    </div>
                    <PBadge p={c.patient.priority} />
                  </div>
                  <div style={{ marginBottom:14 }}>
                    <div style={{ height:5, background:C.bg, borderRadius:3, overflow:"hidden" }}>
                      <div style={{ height:"100%", borderRadius:3, background:C.amber, width:`${Math.min(100,Math.round((1-c.remaining/(c.patient.serviceTime||5))*100))}%`, transition:"width 1s ease" }} />
                    </div>
                    <div style={{ fontSize:11, color:C.textMute, fontFamily:M, marginTop:4 }}>{c.remaining} min remaining</div>
                  </div>
                  <button onClick={()=>onComplete(c.id, c.patient._id||c.patient.id)} disabled={completingCid===c.id}
                    style={{ width:"100%", padding:"9px 0", borderRadius:9, border:`1px solid ${C.green}30`, background:C.greenPale, color:C.green, fontFamily:D, fontSize:13, fontWeight:700, cursor:completingCid===c.id?"not-allowed":"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
                    {completingCid===c.id?<><Spinner/>Completing…</>:"✓ Mark complete"}
                  </button>
                </>
              ):(
                <>
                  <div style={{ fontSize:13, color:C.textMute, fontFamily:M, textAlign:"center", padding:"10px 0 14px" }}>{c.open?"Counter available":"Counter is closed"}</div>
                  {c.open&&(
                    <button onClick={()=>onCallNext(c.id,c.dept)} disabled={!queue.length||callingCid===c.id}
                      style={{ width:"100%", padding:"9px 0", borderRadius:9, border:"none", background:queue.length&&callingCid!==c.id?C.blue:C.bg, color:queue.length&&callingCid!==c.id?"#fff":C.textMute, fontFamily:D, fontSize:13, fontWeight:700, cursor:queue.length&&callingCid!==c.id?"pointer":"not-allowed", display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
                      {callingCid===c.id?<><Spinner/>Calling next…</>:queue.length?"Call Next":"Queue empty"}
                    </button>
                  )}
                </>
              )}
            </div>
            <div style={{ padding:"8px 18px", borderTop:`1px solid ${C.border}`, fontSize:10, fontFamily:M, color:C.textMute, letterSpacing:"0.05em" }}>DEPT: {c.dept.toUpperCase()}</div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function Triage({ queue, onChange }) {
  const [sel,sel_set]=useState(null);
  const [np,np_set]=useState("");
  const [note,note_set]=useState("");
  const [log,log_set]=useState([]);
  const [applying,applying_set]=useState(false);
  async function apply(){
    if(!sel||!np||applying) return;
    applying_set(true);
    try{
      await onChange(sel._id||sel.id,np,note);
      log_set(l=>[{time:new Date().toLocaleTimeString("en-IN"),token:sel.token,from:sel.priority,to:np,note},...l].slice(0,12));
      sel_set(null);np_set("");note_set("");
    }finally{applying_set(false);}
  }
  return (
    <Panel title="Priority Triage" sub="Manually reassign patient priority levels">
      <div style={{ display:"grid", gridTemplateColumns:"1fr 300px", gap:20 }}>
        <div>
          {["critical","urgent","normal"].map(prio=>{
            const pts=queue.filter(p=>p.priority===prio);
            return(
              <div key={prio} style={{ marginBottom:18 }}>
                <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
                  <div style={{ width:8,height:8,borderRadius:"50%",background:PCOL[prio] }}/>
                  <span style={{ fontFamily:M,fontSize:11,color:PCOL[prio],fontWeight:700,letterSpacing:"0.06em" }}>{PLAB[prio].toUpperCase()}</span>
                  <span style={{ fontFamily:M,fontSize:11,color:C.textMute }}>({pts.length})</span>
                </div>
                {pts.length===0?(
                  <div style={{ padding:"12px 16px",background:C.surface,border:`1px solid ${C.border}`,borderRadius:10,fontSize:12,color:C.textMute,fontFamily:M }}>No {prio} patients</div>
                ):pts.map(p=>{
                  const pid=p._id||p.id;
                  const selId=sel?._id||sel?.id;
                  return(
                    <div key={pid} onClick={()=>{sel_set(p);np_set(p.priority);}} style={{ display:"flex",alignItems:"center",gap:12,padding:"11px 16px",borderRadius:10,marginBottom:6,background:selId===pid?PBG[prio]:C.surface,border:`1.5px solid ${selId===pid?PCOL[prio]+"55":C.border}`,cursor:"pointer",transition:"all 0.15s" }}>
                      <div style={{ width:34,height:34,borderRadius:8,background:PBG[prio],display:"flex",alignItems:"center",justifyContent:"center",fontFamily:M,fontSize:11,fontWeight:700,color:PCOL[prio],flexShrink:0 }}>{p.token.split("-")[0]}</div>
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:13,fontWeight:600,color:C.text,fontFamily:D }}>{p.name}</div>
                        <div style={{ fontSize:11,color:C.textMute,fontFamily:M }}>{p.token} · {waitMin(p.arrivedAt)}m wait</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
        <div style={{ position:"sticky",top:20 }}>
          <div style={{ background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:20,marginBottom:12 }}>
            <div style={{ fontSize:10,fontFamily:M,color:C.textMute,letterSpacing:"0.08em",marginBottom:14 }}>TRIAGE EDITOR</div>
            {sel?(
              <>
                <div style={{ background:C.surface2,borderRadius:10,padding:"12px 14px",marginBottom:16 }}>
                  <div style={{ fontSize:14,fontWeight:700,color:C.text,fontFamily:D }}>{sel.name}</div>
                  <div style={{ fontSize:12,color:C.textMid,fontFamily:M,marginTop:2 }}>{sel.token} · Age {sel.age}</div>
                  <div style={{ marginTop:8 }}><PBadge p={sel.priority}/></div>
                </div>
                <div style={{ marginBottom:14 }}>
                  <div style={{ fontSize:10,fontFamily:M,color:C.textMute,letterSpacing:"0.06em",marginBottom:8 }}>REASSIGN TO</div>
                  {["critical","urgent","normal"].map(prio=>(
                    <button key={prio} onClick={()=>np_set(prio)} style={{ width:"100%",padding:"9px 14px",borderRadius:9,marginBottom:6,border:`1.5px solid ${np===prio?PCOL[prio]:C.border}`,background:np===prio?PBG[prio]:"transparent",color:np===prio?PCOL[prio]:C.textMid,fontFamily:M,fontSize:12,fontWeight:700,cursor:"pointer",textAlign:"left",display:"flex",alignItems:"center",gap:8 }}>
                      <div style={{ width:7,height:7,borderRadius:"50%",background:PCOL[prio] }}/>{PLAB[prio]}
                    </button>
                  ))}
                </div>
                <textarea value={note} onChange={e=>note_set(e.target.value)} rows={2} placeholder="Clinical note (optional)…"
                  style={{ width:"100%",padding:"9px 12px",borderRadius:9,marginBottom:12,background:C.surface2,border:`1px solid ${C.border}`,color:C.text,fontFamily:B,fontSize:13,resize:"none",outline:"none",boxSizing:"border-box" }}/>
                <button onClick={apply} disabled={!np||applying} style={{ width:"100%",padding:"10px 0",borderRadius:10,border:"none",background:applying?C.bluePale:C.blue,color:applying?C.blue:"#fff",fontFamily:D,fontSize:14,fontWeight:700,cursor:applying?"not-allowed":"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:6 }}>
                  {applying?<><Spinner/>Applying…</>:"Apply change"}
                </button>
              </>
            ):(
              <div style={{ textAlign:"center",padding:"28px 0",color:C.textMute,fontFamily:M,fontSize:12 }}>Select a patient to reassign priority</div>
            )}
          </div>
          {log.length>0&&(
            <div style={{ background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:16 }}>
              <div style={{ fontSize:10,fontFamily:M,color:C.textMute,letterSpacing:"0.07em",marginBottom:10 }}>CHANGE LOG</div>
              {log.slice(0,5).map((l,i)=>(
                <div key={i} style={{ fontSize:11,fontFamily:M,color:C.textMid,padding:"5px 0",borderBottom:`1px solid ${C.border}` }}>
                  <span style={{ color:C.blue }}>{l.time}</span> · {l.token} · <span style={{ color:PCOL[l.from] }}>{l.from}</span>→<span style={{ color:PCOL[l.to] }}>{l.to}</span>
                  {l.note&&<span style={{ color:C.textMute }}> · {l.note}</span>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Panel>
  );
}

function Analytics() {
  const [data,setData]=useState(null);
  const [loading,setLoading]=useState(true);
  useEffect(()=>{
    let cancelled=false;
    async function load(){
      setLoading(true);
      try{
        const res=await API.get("/api/queue/analytics");
        if(!cancelled)setData(res.data);
      }catch{
        if(!cancelled)setData({
          served:0,avgWait:"—",peakHour:"—",efficiency:"—",
          hourly:Array.from({length:10},(_,i)=>({h:`${8+i}h`,arr:Math.floor(Math.random()*16+3),srvd:Math.floor(Math.random()*14+2)})),
          deptLoad:DEPTS.map(d=>({d,v:Math.floor(Math.random()*80+10)})),
        });
      }finally{if(!cancelled)setLoading(false);}
    }
    load();
    const id=setInterval(load,30000);
    return()=>{cancelled=true;clearInterval(id);};
  },[]);
  const maxV=data?Math.max(...data.hourly.map(h=>h.arr),1):1;
  return (
    <Panel title="Analytics" sub="Today's performance — wait times, throughput, peak hours">
      <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:20 }}>
        <Metric label="PATIENTS SERVED" value={data?.served??"…"} accent={C.green}  icon="✓"  loading={loading}/>
        <Metric label="AVG WAIT TIME"   value={data?.avgWait??"—"} accent={C.blue}  icon="⏱"  loading={loading}/>
        <Metric label="PEAK HOUR"       value={data?.peakHour??"—"} accent={C.amber} icon="📈" loading={loading}/>
        <Metric label="EFFICIENCY"      value={data?.efficiency??"—"} accent={C.green} icon="⚡" loading={loading}/>
      </div>
      <div style={{ background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:"20px 24px",marginBottom:14 }}>
        <div style={{ fontSize:11,fontFamily:M,color:C.textMute,letterSpacing:"0.07em",marginBottom:18 }}>HOURLY ARRIVALS VS SERVED</div>
        <div style={{ display:"flex",alignItems:"flex-end",gap:6,height:140 }}>
          {(data?.hourly||Array.from({length:10},(_,i)=>({h:`${8+i}h`,arr:0,srvd:0}))).map((h,i)=>(
            <div key={i} style={{ flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3 }}>
              <div style={{ width:"100%",display:"flex",gap:2,alignItems:"flex-end",height:120 }}>
                <div style={{ flex:1,background:C.blue,borderRadius:"3px 3px 0 0",opacity:0.75,height:`${Math.max(4,Math.round((h.arr/maxV)*120))}px` }}/>
                <div style={{ flex:1,background:C.green,borderRadius:"3px 3px 0 0",opacity:0.8,height:`${Math.max(4,Math.round((h.srvd/maxV)*120))}px` }}/>
              </div>
              <div style={{ fontSize:9,fontFamily:M,color:C.textMute }}>{h.h}</div>
            </div>
          ))}
        </div>
        <div style={{ display:"flex",gap:20,marginTop:12,fontSize:11,fontFamily:M,color:C.textMid }}>
          <span><span style={{ display:"inline-block",width:10,height:10,borderRadius:2,background:C.blue,marginRight:5 }}/>Arrivals</span>
          <span><span style={{ display:"inline-block",width:10,height:10,borderRadius:2,background:C.green,marginRight:5 }}/>Served</span>
        </div>
      </div>
      <div style={{ background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:"20px 24px" }}>
        <div style={{ fontSize:11,fontFamily:M,color:C.textMute,letterSpacing:"0.07em",marginBottom:18 }}>DEPARTMENT LOAD</div>
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px 32px" }}>
          {(data?.deptLoad||DEPTS.map(d=>({d,v:0}))).map((dl,i)=>{
            const col=dl.v>70?C.red:dl.v>45?C.amber:C.green;
            return(
              <div key={i}>
                <div style={{ display:"flex",justifyContent:"space-between",marginBottom:5 }}>
                  <span style={{ fontSize:12,color:C.textMid,fontFamily:M }}>{dl.d}</span>
                  <span style={{ fontSize:12,fontFamily:M,color:col,fontWeight:700 }}>{dl.v}%</span>
                </div>
                <div style={{ height:5,background:C.bg,borderRadius:3,overflow:"hidden" }}>
                  <div style={{ height:"100%",borderRadius:3,background:col,width:`${dl.v}%`,transition:"width 0.8s" }}/>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Panel>
  );
}

function Staff() {
  const [doctors,setDoctors]=useState([]);
  const [loading,setLoading]=useState(true);
  const [showAdd,setShowAdd]=useState(false);
  const [saving,setSaving]=useState(false);
  const [deletingId,setDel]=useState(null);
  const [newDoc,setNewDoc]=useState({name:"",dept:"General OPD",role:"doctor"});
  const [toast,setToast]=useState({msg:"",ok:true});
  function showT(msg,ok=true){setToast({msg,ok});setTimeout(()=>setToast({msg:"",ok:true}),3000);}
  useEffect(()=>{
    let c=false;
    async function load(){
      try{const res=await API.get("/api/staff");if(!c)setDoctors(res.data);}
      catch{if(!c)setDoctors([...INIT_DOCTORS]);}
      finally{if(!c)setLoading(false);}
    }
    load();return()=>{c=true;};
  },[]);
  async function setStatus(id,status){
    const prev=doctors;
    setDoctors(ds=>ds.map(d=>(d._id||d.id)===id?{...d,status}:d));
    try{await API.put(`/api/staff/${id}/status`,{status});showT(`Status → ${status}`);}
    catch(err){setDoctors(prev);showT(errMsg(err),false);}
  }
  async function addDoctor(){
    if(!newDoc.name.trim())return;
    setSaving(true);
    try{const res=await API.post("/api/staff",newDoc);setDoctors(ds=>[...ds,res.data]);setNewDoc({name:"",dept:"General OPD",role:"doctor"});setShowAdd(false);showT("Doctor added");}
    catch(err){showT(errMsg(err),false);}
    finally{setSaving(false);}
  }
  async function removeDoctor(id){
    if(!window.confirm("Remove this staff member?"))return;
    setDel(id);
    try{await API.delete(`/api/staff/${id}`);setDoctors(ds=>ds.filter(d=>(d._id||d.id)!==id));showT("Staff removed");}
    catch(err){showT(errMsg(err),false);}
    finally{setDel(null);}
  }
  const SC={available:C.green,busy:C.amber,break:C.textMute};
  const SB={available:C.greenPale,busy:C.amberPale,break:C.bg};
  return(
    <>
      <Toast msg={toast.msg} ok={toast.ok}/>
      <Panel title="Staff Management" sub="Doctors, roles and availability status"
        right={<button onClick={()=>setShowAdd(s=>!s)} style={{ padding:"8px 18px",borderRadius:9,border:"none",background:C.blue,color:"#fff",fontFamily:D,fontSize:13,fontWeight:700,cursor:"pointer" }}>+ Add doctor</button>}>
        {showAdd&&(
          <div style={{ background:C.surface,border:`1px solid ${C.border2}`,borderRadius:14,padding:20,marginBottom:20 }}>
            <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr auto",gap:10,alignItems:"flex-end" }}>
              {[["name","Full name"],["dept","Department"]].map(([f,ph])=>(
                <div key={f}>
                  <div style={{ fontSize:10,fontFamily:M,color:C.textMute,marginBottom:5,letterSpacing:"0.05em" }}>{ph.toUpperCase()}</div>
                  {f==="dept"?(
                    <select value={newDoc[f]} onChange={e=>setNewDoc(p=>({...p,[f]:e.target.value}))} style={{ width:"100%",padding:"9px 12px",borderRadius:8,fontSize:13,fontFamily:M,background:C.surface2,border:`1px solid ${C.border}`,color:C.text,outline:"none" }}>
                      {DEPTS.map(d=><option key={d}>{d}</option>)}
                    </select>
                  ):(
                    <input value={newDoc[f]} onChange={e=>setNewDoc(p=>({...p,[f]:e.target.value}))} placeholder={ph} style={{ width:"100%",padding:"9px 12px",borderRadius:8,fontSize:13,fontFamily:M,background:C.surface2,border:`1px solid ${C.border}`,color:C.text,outline:"none",boxSizing:"border-box" }}/>
                  )}
                </div>
              ))}
              <div>
                <div style={{ fontSize:10,fontFamily:M,color:C.textMute,marginBottom:5,letterSpacing:"0.05em" }}>ROLE</div>
                <select value={newDoc.role} onChange={e=>setNewDoc(p=>({...p,role:e.target.value}))} style={{ width:"100%",padding:"9px 12px",borderRadius:8,fontSize:13,fontFamily:M,background:C.surface2,border:`1px solid ${C.border}`,color:C.text,outline:"none" }}>
                  {["doctor","nurse","receptionist"].map(r=><option key={r}>{r}</option>)}
                </select>
              </div>
              <button onClick={addDoctor} disabled={saving} style={{ padding:"9px 18px",borderRadius:8,border:"none",background:saving?C.bluePale:C.green,color:saving?C.blue:"#fff",fontFamily:D,fontSize:13,fontWeight:700,cursor:saving?"not-allowed":"pointer",display:"flex",alignItems:"center",gap:6 }}>
                {saving?<><Spinner/>Saving…</>:"Save"}
              </button>
            </div>
          </div>
        )}
        {loading?(
          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:12 }}>
            {Array.from({length:4}).map((_,i)=>(
              <div key={i} style={{ height:180,background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,animation:"mq-pulse 1.2s ease infinite" }}/>
            ))}
          </div>
        ):(
          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:12 }}>
            {doctors.map(d=>{
              const did=d._id||d.id;
              return(
                <div key={did} style={{ background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:"18px 20px",opacity:deletingId===did?0.4:1,transition:"opacity 0.3s" }}>
                  <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14 }}>
                    <div style={{ display:"flex",alignItems:"center",gap:10 }}>
                      <div style={{ width:38,height:38,borderRadius:10,background:C.bluePale,border:`1px solid ${C.border2}`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:M,fontSize:14,fontWeight:700,color:C.blue }}>
                        {d.name.split(" ").pop()[0]}
                      </div>
                      <div>
                        <div style={{ fontSize:14,fontWeight:700,color:C.text,fontFamily:D }}>{d.name}</div>
                        <div style={{ fontSize:11,color:C.textMid,fontFamily:M }}>{d.dept}</div>
                      </div>
                    </div>
                    <div style={{ display:"flex",alignItems:"center",gap:6 }}>
                      <span style={{ fontFamily:M,fontSize:9,fontWeight:700,letterSpacing:"0.06em",padding:"3px 8px",borderRadius:99,background:SB[d.status],color:SC[d.status],border:`1px solid ${SC[d.status]}30` }}>{d.status?.toUpperCase()}</span>
                      <button onClick={()=>removeDoctor(did)} disabled={deletingId===did} style={{ width:22,height:22,borderRadius:"50%",border:"none",background:C.redPale,color:C.red,fontFamily:M,fontSize:11,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center" }}>✕</button>
                    </div>
                  </div>
                  <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",background:C.surface2,borderRadius:8,padding:"8px 12px",marginBottom:14 }}>
                    <span style={{ fontSize:11,color:C.textMid,fontFamily:M }}>Patients today</span>
                    <span style={{ fontSize:16,fontWeight:700,fontFamily:M,color:C.text }}>{d.seen||0}</span>
                  </div>
                  <div style={{ display:"flex",gap:5 }}>
                    {["available","busy","break"].map(s=>(
                      <button key={s} onClick={()=>setStatus(did,s)} style={{ flex:1,padding:"6px 0",borderRadius:7,cursor:"pointer",fontFamily:M,fontSize:10,fontWeight:700,background:d.status===s?SB[s]:"transparent",color:d.status===s?SC[s]:C.textMute,border:`1px solid ${d.status===s?SC[s]+"40":C.border}` }}>{s}</button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Panel>
    </>
  );
}

function Broadcast() {
  const socket=useSocket();
  const [msg,setMsg]=useState("");
  const [type,setType]=useState("info");
  const [target,setTarget]=useState("all");
  const [sent,setSent]=useState([]);
  const [loading,setLoading]=useState(false);
  const [fetching,setFetching]=useState(true);
  const [toast,setToast]=useState({msg:"",ok:true});
  function showT(m,ok=true){setToast({msg:m,ok});setTimeout(()=>setToast({msg:"",ok:true}),3000);}
  useEffect(()=>{
    async function load(){
      try{const res=await API.get("/api/broadcast");setSent(res.data.slice(0,8));}
      catch{}finally{setFetching(false);}
    }
    load();
  },[]);
  const TYPES=[{id:"info",col:C.blue,bg:C.bluePale,label:"Info"},{id:"warning",col:C.amber,bg:C.amberPale,label:"Warning"},{id:"urgent",col:C.red,bg:C.redPale,label:"Urgent"}];
  const TEMPLATES=["Counter 2 is now open. Please proceed.","Temporary delay in Cardiology — thank you for your patience.","Please have your patient ID and prescription ready.","Emergency in progress. Please remain seated."];
  const tc=TYPES.find(t=>t.id===type);
  async function send(){
    if(!msg.trim()||loading)return;
    setLoading(true);
    try{
      const res=await API.post("/api/broadcast",{message:msg,type,target});
      setSent(s=>[res.data,...s].slice(0,8));
      if(socket)socket.emit("broadcast_alert",{message:msg,type,target});
      setMsg("");showT("Broadcast sent");
    }catch(err){showT(errMsg(err),false);}
    finally{setLoading(false);}
  }
  return(
    <>
      <Toast msg={toast.msg} ok={toast.ok}/>
      <Panel title="Broadcast Alerts" sub="Send real-time messages to waiting patients">
        <div style={{ display:"grid",gridTemplateColumns:"1fr 340px",gap:20 }}>
          <div style={{ background:C.surface,border:`1px solid ${C.border}`,borderRadius:16,padding:24 }}>
            <div style={{ marginBottom:16 }}>
              <div style={{ fontSize:11,fontFamily:M,color:C.textMute,letterSpacing:"0.07em",marginBottom:8 }}>ALERT TYPE</div>
              <div style={{ display:"flex",gap:8 }}>
                {TYPES.map(t=>(
                  <button key={t.id} onClick={()=>setType(t.id)} style={{ flex:1,padding:"9px 0",borderRadius:9,cursor:"pointer",fontFamily:M,fontSize:11,fontWeight:700,background:type===t.id?t.bg:"transparent",color:type===t.id?t.col:C.textMid,border:`1.5px solid ${type===t.id?t.col+"55":C.border}` }}>{t.label}</button>
                ))}
              </div>
            </div>
            <div style={{ marginBottom:16 }}>
              <div style={{ fontSize:11,fontFamily:M,color:C.textMute,letterSpacing:"0.07em",marginBottom:8 }}>SEND TO</div>
              <select value={target} onChange={e=>setTarget(e.target.value)} style={{ width:"100%",padding:"10px 14px",borderRadius:9,fontSize:13,fontFamily:M,background:C.surface2,border:`1px solid ${C.border}`,color:C.text,outline:"none" }}>
                <option value="all">All waiting patients</option>
                {DEPTS.map(d=><option key={d} value={d}>{d} only</option>)}
              </select>
            </div>
            <div style={{ marginBottom:14 }}>
              <div style={{ fontSize:11,fontFamily:M,color:C.textMute,letterSpacing:"0.07em",marginBottom:8 }}>QUICK TEMPLATES</div>
              <div style={{ display:"flex",flexDirection:"column",gap:5 }}>
                {TEMPLATES.map((t,i)=>(
                  <button key={i} onClick={()=>setMsg(t)} style={{ padding:"8px 12px",borderRadius:8,border:`1px solid ${C.border}`,background:"transparent",color:C.textMid,fontFamily:B,fontSize:13,cursor:"pointer",textAlign:"left" }}>{t}</button>
                ))}
              </div>
            </div>
            <div style={{ marginBottom:16 }}>
              <div style={{ fontSize:11,fontFamily:M,color:C.textMute,letterSpacing:"0.07em",marginBottom:8 }}>MESSAGE</div>
              <textarea value={msg} onChange={e=>setMsg(e.target.value.slice(0,300))} rows={3} placeholder="Type your message…"
                style={{ width:"100%",padding:"11px 14px",borderRadius:10,background:C.surface2,border:`1.5px solid ${msg?tc.col+"55":C.border}`,color:C.text,fontFamily:B,fontSize:14,resize:"none",outline:"none",boxSizing:"border-box",lineHeight:1.6 }}/>
              <div style={{ fontSize:10,fontFamily:M,color:C.textMute,textAlign:"right",marginTop:3 }}>{msg.length}/300</div>
            </div>
            <button onClick={send} disabled={!msg.trim()||loading} style={{ width:"100%",padding:"12px 0",borderRadius:10,border:"none",background:msg.trim()?tc.col:C.bg,color:msg.trim()?"#fff":C.textMute,fontFamily:D,fontSize:15,fontWeight:700,cursor:msg.trim()?"pointer":"not-allowed",display:"flex",alignItems:"center",justifyContent:"center",gap:8 }}>
              {loading?<><Spinner/>Sending…</>:"📢 Broadcast now"}
            </button>
          </div>
          <div>
            <div style={{ fontSize:11,fontFamily:M,color:C.textMute,letterSpacing:"0.07em",marginBottom:12 }}>SENT ALERTS</div>
            {fetching?(
              Array.from({length:3}).map((_,i)=>(
                <div key={i} style={{ height:64,borderRadius:10,background:C.surface,border:`1px solid ${C.border}`,marginBottom:8,animation:"mq-pulse 1.2s ease infinite" }}/>
              ))
            ):sent.length===0?(
              <div style={{ padding:"32px 0",textAlign:"center",color:C.textMute,fontFamily:M,fontSize:12 }}>No alerts sent yet</div>
            ):sent.map(s=>{
              const tc2=TYPES.find(t=>t.id===s.type)||TYPES[0];
              return(
                <div key={s._id||s.id||Math.random()} style={{ display:"flex",gap:10,padding:"12px 14px",borderRadius:10,marginBottom:8,background:tc2.bg,border:`1px solid ${tc2.col}30` }}>
                  <div style={{ width:4,borderRadius:2,background:tc2.col,flexShrink:0 }}/>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:13,color:C.text,fontFamily:B,lineHeight:1.5 }}>{s.message||s.msg}</div>
                    <div style={{ fontSize:10,fontFamily:M,color:tc2.col,marginTop:4 }}>
                      {s.createdAt?new Date(s.createdAt).toLocaleTimeString("en-IN"):s.time} · {s.target==="all"?"All":s.target}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Panel>
    </>
  );
}

export default function AdminDashboard() {
  const navigate=useNavigate();
  const socket=useSocket();
  const [tab,setTab]=useState("queue");
  const [queue,setQueue]=useState([]);
  const [counters,setCounters]=useState([...INIT_COUNTERS]);
  const [served,setServed]=useState(0);
  const [qLoading,setQLoading]=useState(true);
  const [callingId,setCallingId]=useState(null);
  const [removingId,setRemovingId]=useState(null);
  const [callingCid,setCallingCid]=useState(null);
  const [completingCid,setCompletingCid]=useState(null);
  const [toast,setToast]=useState({msg:"",ok:true});
  const counterTimerRef=useRef(null);
  const adminData=JSON.parse(localStorage.getItem("staffUser")||"{}");
  const adminName=adminData.name||"Admin";

  function showToast(msg,ok=true){setToast({msg,ok});setTimeout(()=>setToast({msg:"",ok:true}),3500);}

  const fetchQueue=useCallback(async()=>{
    try{
      const res=await API.get("/api/queue/live");
      const data=Array.isArray(res.data)?res.data:res.data.queue||[];
      setQueue(data.sort((a,b)=>PORDER[a.priority]-PORDER[b.priority]));
    }catch(err){console.error("Queue fetch failed:",errMsg(err));}
    finally{setQLoading(false);}
  },[]);

  useEffect(()=>{fetchQueue();},[fetchQueue]);

  useEffect(()=>{
    if(!socket)return;
    socket.on("queue_updated",()=>fetchQueue());
    socket.on("patient_added",(patient)=>{
      setQueue(q=>{
        if(q.find(p=>(p._id||p.id)===(patient._id||patient.id)))return q;
        return[...q,patient].sort((a,b)=>PORDER[a.priority]-PORDER[b.priority]);
      });
    });
    socket.on("patient_called",({patientId})=>{setQueue(q=>q.filter(p=>(p._id||p.id)!==patientId));});
    socket.on("patient_removed",({patientId})=>{setQueue(q=>q.filter(p=>(p._id||p.id)!==patientId));});
    return()=>{socket.off("queue_updated");socket.off("patient_added");socket.off("patient_called");socket.off("patient_removed");};
  },[socket,fetchQueue]);

  useEffect(()=>{
    counterTimerRef.current=setInterval(()=>{
      setCounters(cs=>cs.map(c=>{
        if(!c.open||!c.patient||c.remaining<=0)return c;
        return{...c,remaining:c.remaining-1};
      }));
    },60000);
    return()=>clearInterval(counterTimerRef.current);
  },[]);

  async function callPatient(patient){
    const fc=counters.find(c=>c.open&&!c.patient);
    if(!fc){showToast("No free counter available",false);return;}
    const pid=patient._id||patient.id;
    setCallingId(pid);
    try{
      const res=await API.put(`/api/queue/call/${pid}`);
      const called=res.data.patient||patient;
      setCounters(cs=>cs.map(c=>c.id===fc.id?{...c,patient:called,remaining:called.serviceTime||10}:c));
      setQueue(q=>q.filter(p=>(p._id||p.id)!==pid));
      showToast(`${patient.name} called to ${fc.name}`);
    }catch(err){showToast(errMsg(err),false);}
    finally{setCallingId(null);}
  }

  async function callNext(cid,dept){
    setCallingCid(cid);
    try{
      const res=await API.put("/api/queue/call-next",{dept});
      const np=res.data.patient;
      setCounters(cs=>cs.map(c=>c.id===cid?{...c,patient:np,remaining:np.serviceTime||10}:c));
      setQueue(q=>q.filter(p=>(p._id||p.id)!==(np._id||np.id)));
      showToast(`${np.name} called to Counter ${cid}`);
    }catch(err){showToast(errMsg(err),false);}
    finally{setCallingCid(null);}
  }

  async function complete(cid,patientId){
    setCompletingCid(cid);
    try{
      if(patientId)await API.put(`/api/queue/complete/${patientId}`);
      setCounters(cs=>cs.map(c=>c.id===cid?{...c,patient:null,remaining:0}:c));
      setServed(s=>s+1);
      showToast("Patient marked as complete");
    }catch(err){showToast(errMsg(err),false);}
    finally{setCompletingCid(null);}
  }

  function toggleCounter(id){setCounters(cs=>cs.map(c=>c.id===id?{...c,open:!c.open}:c));}

  async function changePrio(pid,np,note=""){
    setQueue(q=>q.map(p=>(p._id||p.id)===pid?{...p,priority:np}:p).sort((a,b)=>PORDER[a.priority]-PORDER[b.priority]));
    try{
      await API.put(`/api/queue/priority/${pid}`,{priority:np,note});
      showToast(`Priority updated to ${np}`);
    }catch(err){
      await fetchQueue();
      showToast(errMsg(err),false);
      throw err;
    }
  }

  async function removePatient(pid){
    setRemovingId(pid);
    try{
      await API.delete(`/api/queue/${pid}`);
      setQueue(q=>q.filter(p=>(p._id||p.id)!==pid));
      showToast("Patient removed from queue");
    }catch(err){showToast(errMsg(err),false);}
    finally{setRemovingId(null);}
  }

  const busyC=counters.filter(c=>c.patient).length;
  const activeC=counters.filter(c=>c.open).length;

  return(
    <div style={{ minHeight:"100vh",background:C.bg,display:"flex",flexDirection:"column" }}>
      <Toast msg={toast.msg} ok={toast.ok}/>
      <nav style={{ display:"flex",alignItems:"center",justifyContent:"space-between",padding:"16px 32px",background:C.surface,borderBottom:`1px solid ${C.border}`,position:"sticky",top:0,zIndex:200 }}>
        <a href="/" style={{ display:"flex",alignItems:"center",gap:10,textDecoration:"none" }}>
          <div style={{ width:34,height:34,borderRadius:9,background:C.blue,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:16,fontFamily:M,fontWeight:700 }}>M</div>
          <div>
            <div style={{ fontSize:15,fontWeight:700,fontFamily:D,color:C.text,letterSpacing:"-0.02em" }}>MediQueue</div>
            <div style={{ fontSize:9,fontFamily:M,color:C.textMute,letterSpacing:"0.08em" }}>ADMIN DASHBOARD</div>
          </div>
        </a>
        <div style={{ display:"flex",gap:10,alignItems:"center" }}>
          {[{l:"Queue",v:queue.length,c:queue.length>10?C.red:C.amber},{l:"Counters",v:`${busyC}/${activeC}`,c:C.blue},{l:"Served",v:served,c:C.green}].map((s,i)=>(
            <div key={i} style={{ fontFamily:M,fontSize:12,background:C.surface2,border:`1px solid ${C.border}`,padding:"5px 12px",borderRadius:7,color:s.c }}>{s.l}: <strong>{s.v}</strong></div>
          ))}
          <div style={{ fontFamily:M,fontSize:11,color:C.green,background:C.greenPale,border:`1px solid ${C.green}30`,padding:"4px 10px",borderRadius:99 }}>● LIVE</div>
          <div style={{ width:1,height:24,background:C.border,margin:"0 4px" }}/>
          <span style={{ fontFamily:D,fontSize:13,color:C.textMid }}>Hi, <strong style={{ color:C.text }}>{adminName}</strong></span>
          <button onClick={()=>{localStorage.removeItem("staffToken");localStorage.removeItem("staffUser");navigate("/login");}} style={{ padding:"7px 16px",borderRadius:7,border:`1.5px solid ${C.border}`,background:"transparent",color:C.textMid,fontFamily:D,fontSize:13,fontWeight:600,cursor:"pointer" }}>Logout</button>
        </div>
      </nav>
      <div style={{ background:C.blue,paddingBottom:14 }}>
        <div style={{ maxWidth:1300,margin:"0 auto",padding:"0 32px" }}>
          <div style={{ display:"flex",gap:4,overflowX:"auto",paddingTop:14 }}>
            {TABS.map(t=>(
              <button key={t.id} onClick={()=>setTab(t.id)} style={{ padding:"10px 20px",borderRadius:"10px 10px 0 0",border:"none",cursor:"pointer",fontFamily:D,fontSize:13,fontWeight:600,whiteSpace:"nowrap",transition:"all 0.15s",background:tab===t.id?C.bg:"rgba(255,255,255,0.12)",color:tab===t.id?C.blue:"rgba(255,255,255,0.85)" }}>
                {t.icon} {t.label}
                {t.id==="queue"&&queue.length>0&&<span style={{ marginLeft:6,background:C.red,color:"#fff",fontSize:10,fontFamily:M,fontWeight:700,padding:"1px 6px",borderRadius:99 }}>{queue.length}</span>}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div style={{ flex:1,maxWidth:1300,margin:"0 auto",width:"100%",padding:"28px 32px 60px" }}>
        {tab==="queue"     && <LiveQueue queue={queue} loading={qLoading} onCall={callPatient} onRemove={removePatient} callingId={callingId} removingId={removingId}/>}
        {tab==="counters"  && <Counters counters={counters} queue={queue} onToggle={toggleCounter} onCallNext={callNext} onComplete={complete} callingCid={callingCid} completingCid={completingCid}/>}
        {tab==="priority"  && <Triage queue={queue} onChange={changePrio}/>}
        {tab==="analytics" && <Analytics/>}
        {tab==="staff"     && <Staff/>}
        {tab==="broadcast" && <Broadcast/>}
      </div>
      <footer style={{ textAlign:"center",padding:"18px 32px",borderTop:`1px solid ${C.border}`,background:C.surface,fontFamily:M,fontSize:12,color:C.textMute }}>
        MediQueue Admin © {new Date().getFullYear()}
      </footer>
      <style>{`@keyframes mq-spin{to{transform:rotate(360deg)}}@keyframes mq-pulse{0%,100%{opacity:1}50%{opacity:0.45}}`}</style>
    </div>
  );
}
