import { Link } from "react-router-dom";

const C = {
  blue:"#0e63bd", blueDeep:"#0a4fa0", bluePale:"#e8f0fb",
  bg:"#f7f5f0", surface:"#ffffff", border:"rgba(0,0,0,0.08)",
  text:"#111827", textMid:"#4b5563", textMute:"#9ca3af",
  green:"#059669", amber:"#d97706",
};
const D = "'Playfair Display',Georgia,serif";
const M = "'DM Mono','Courier New',monospace";
const B = "Georgia,serif";

export default function Home() {
  return (
    <div style={{ background:C.bg, minHeight:"100vh" }}>
      {/* Navbar */}
      <nav style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
        padding:"18px 40px", background:C.surface, borderBottom:`1px solid ${C.border}` }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:40,height:40,borderRadius:12,background:C.blue,
            display:"flex",alignItems:"center",justifyContent:"center",
            color:"#fff",fontSize:18,fontFamily:M,fontWeight:700 }}>M</div>
          <div>
            <div style={{ fontSize:18,fontWeight:700,fontFamily:D,color:C.text,letterSpacing:"-0.02em" }}>MediQueue</div>
            <div style={{ fontSize:10,fontFamily:M,color:C.textMute,letterSpacing:"0.1em" }}>HOSPITAL QUEUE</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:12 }}>
          <Link to="/client" style={{ fontFamily:D, fontSize:14, fontWeight:600,
            color:C.text, textDecoration:"none", padding:"8px 20px", borderRadius:8 }}>
            Patient
          </Link>
          <Link to="/login" style={{ fontFamily:D, fontSize:14, fontWeight:600,
            color:"#fff", textDecoration:"none", padding:"8px 20px", borderRadius:8,
            background:C.blue }}>
            Staff Login
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ padding:"80px 40px", textAlign:"center" }}>
        <h1 style={{ fontSize:56,fontWeight:700,fontFamily:D,color:C.text,margin:"0 0 20px",letterSpacing:"-0.03em" }}>
          Smart Hospital Queue<br/>Management System
        </h1>
        <p style={{ fontSize:20,color:C.textMid,fontFamily:B,margin:"0 0 40px",maxWidth:600,marginLeft:"auto",marginRight:"auto" }}>
          Streamline patient flow, reduce wait times, and improve hospital operations with real-time queue management.
        </p>
        <div style={{ display:"flex", gap:16, justifyContent:"center" }}>
          <Link to="/client" style={{ fontFamily:D, fontSize:16, fontWeight:700,
            color:"#fff", background:C.blue, padding:"14px 32px", borderRadius:10,
            textDecoration:"none", cursor:"pointer" }}>
            Check Queue →
          </Link>
          <Link to="/login" style={{ fontFamily:D, fontSize:16, fontWeight:700,
            color:C.blue, background:C.bluePale, border:`2px solid ${C.blue}`,
            padding:"12px 32px", borderRadius:10, textDecoration:"none", cursor:"pointer" }}>
            Staff Portal →
          </Link>
        </div>
      </div>

      {/* Features */}
      <div style={{ padding:"80px 40px", background:C.surface }}>
        <h2 style={{ fontSize:40,fontWeight:700,fontFamily:D,color:C.text,margin:"0 0 60px",textAlign:"center" }}>
          Why MediQueue?
        </h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(280px, 1fr))", gap:32, maxWidth:1200, margin:"0 auto" }}>
          {[
            { icon:"⚡", title:"Real-Time Updates", desc:"Live queue status with instant notifications" },
            { icon:"🔺", title:"Smart Prioritization", desc:"Automatic triage for critical & urgent cases" },
            { icon:"📊", title:"Analytics", desc:"Track throughput, wait times, and trends" },
            { icon:"📢", title:"Broadcast Alerts", desc:"Communicate with all patients at once" }
          ].map((f,i)=>(
            <div key={i} style={{ padding:28, background:C.bg, borderRadius:16, border:`1px solid ${C.border}` }}>
              <div style={{ fontSize:40, marginBottom:16 }}>{f.icon}</div>
              <h3 style={{ fontSize:18,fontWeight:700,fontFamily:D,color:C.text,margin:"0 0 8px" }}>{f.title}</h3>
              <p style={{ fontSize:14,color:C.textMid,fontFamily:B,margin:0 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{ padding:"40px", background:C.text, color:"#fff", textAlign:"center" }}>
        <p style={{ fontFamily:M, fontSize:13, margin:0 }}>
          MediQueue © {new Date().getFullYear()} - Hospital Queue Management
        </p>
      </div>
    </div>
  );
}
