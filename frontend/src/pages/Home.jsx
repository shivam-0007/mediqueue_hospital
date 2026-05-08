import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from 'axios';
import { useSocket } from '../contexts/SocketContext';

const C = {
  bg:"#f7f5f0", surface:"#ffffff", surface2:"#f0f4ff",
  blue:"#0e63bd", blueDeep:"#0a4fa0", bluePale:"#e8f0fb",
  border:"rgba(0,0,0,0.08)", border2:"rgba(14,99,189,0.18)",
  text:"#111827", textMid:"#4b5563", textMute:"#9ca3af",
  red:"#dc2626", redPale:"#fef2f2",
  amber:"#d97706", amberPale:"#fffbeb",
  green:"#059669", greenPale:"#ecfdf5",
};
const D = "'Playfair Display',Georgia,serif";
const M = "'DM Mono','Courier New',monospace";
const B = "Georgia,serif";

export default function Home() {
  const socket = useSocket();
  const [liveQueue, setLiveQueue] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [broadcasts, setBroadcasts] = useState([]);
  const [loading, setLoading] = useState(false);
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  // Fetch live queue and doctors
  useEffect(() => {
    fetchLiveData();
    const interval = setInterval(fetchLiveData, 5000); // Refresh every 5 seconds
    return () => clearInterval(interval);
  }, []);

  // Socket listeners for real-time updates
  useEffect(() => {
    if (!socket) return;

    socket.on('queue_updated', () => {
      fetchLiveData();
    });

    socket.on('broadcast_alert', (data) => {
      setBroadcasts(prev => [...prev, data].slice(0, 5));
    });

    socket.on('staff_status_changed', () => {
      console.log('Doctor status changed, refreshing...');
      fetchLiveData();
    });

    socket.on('staff_added', () => {
      console.log('New doctor added, refreshing...');
      fetchLiveData();
    });

    socket.on('staff_removed', () => {
      console.log('Doctor removed, refreshing...');
      fetchLiveData();
    });

    socket.on('doctors_updated', () => {
      console.log('Doctors list updated, refreshing...');
      fetchLiveData();
    });

    return () => {
      socket.off('queue_updated');
      socket.off('broadcast_alert');
      socket.off('staff_status_changed');
      socket.off('staff_added');
      socket.off('staff_removed');
      socket.off('doctors_updated');
    };
  }, [socket]);

  const fetchLiveData = async () => {
    try {
      setLoading(true);
      const [queueRes, doctorsRes] = await Promise.all([
        axios.get(`${API_URL}/api/queue/live`),
        axios.get(`${API_URL}/api/staff/available`)
      ]);

      // Limit queue to first 10 items
      setLiveQueue(queueRes.data.queue?.slice(0, 10) || []);
      setDoctors(doctorsRes.data.doctors?.slice(0, 6) || []);
    } catch (err) {
      console.error("Error fetching live data:", err);
    } finally {
      setLoading(false);
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'critical': return C.red;
      case 'urgent': return C.amber;
      default: return C.green;
    }
  };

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
      <div style={{ padding:"60px 40px", textAlign:"center" }}>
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

      {/* LIVE DASHBOARDS SECTION */}
      <div style={{ padding:"60px 40px", background:C.surface }}>
        <h2 style={{ fontSize:40,fontWeight:700,fontFamily:D,color:C.text,margin:"0 0 40px",textAlign:"center" }}>
          Live Hospital Status
        </h2>

        <div style={{ maxWidth:1400, margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(350px, 1fr))", gap:32 }}>

          {/* Live Queue Section */}
          <div style={{ background:C.bg, borderRadius:16, border:`1px solid ${C.border}`, padding:28 }}>
            <h3 style={{ fontSize:18,fontWeight:700,fontFamily:D,color:C.text,margin:"0 0 20px",display:"flex",alignItems:"center",gap:8 }}>
              <span style={{ fontSize:20 }}>⏳</span> Currently Waiting ({liveQueue.length})
            </h3>

            {liveQueue.length > 0 ? (
              <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                {liveQueue.slice(0, 5).map((patient, idx) => (
                  <div key={patient._id} style={{ 
                    padding:12, 
                    background:C.surface, 
                    borderRadius:10,
                    border:`1px solid ${C.border}`,
                    display:"flex",
                    justifyContent:"space-between",
                    alignItems:"center"
                  }}>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:13,fontWeight:600,fontFamily:B,color:C.text }}>
                        #{idx + 1} — {patient.token}
                      </div>
                      <div style={{ fontSize:11,color:C.textMid,fontFamily:M,marginTop:2 }}>
                        {patient.department}
                      </div>
                    </div>
                    <div style={{ 
                      padding:"4px 10px",
                      borderRadius:6,
                      background:getPriorityColor(patient.priority) + "22",
                      color:getPriorityColor(patient.priority),
                      fontSize:10,
                      fontFamily:M,
                      fontWeight:600,
                      textTransform:"uppercase"
                    }}>
                      {patient.priority}
                    </div>
                  </div>
                ))}
                {liveQueue.length > 5 && (
                  <div style={{ fontSize:12,color:C.textMid,textAlign:"center",padding:12 }}>
                    +{liveQueue.length - 5} more patients waiting
                  </div>
                )}
              </div>
            ) : (
              <div style={{ fontSize:13,color:C.textMid,padding:20,textAlign:"center" }}>
                No patients waiting at the moment
              </div>
            )}

            <Link to="/client" style={{ 
              display:"block",
              marginTop:16,
              padding:"12px",
              textAlign:"center",
              background:C.blue,
              color:"#fff",
              borderRadius:10,
              fontFamily:D,
              fontSize:13,
              fontWeight:600,
              textDecoration:"none",
              cursor:"pointer"
            }}>
              Get Your Token →
            </Link>
          </div>

          {/* Doctor Availability Section */}
          <div style={{ background:C.bg, borderRadius:16, border:`1px solid ${C.border}`, padding:28 }}>
            <h3 style={{ fontSize:18,fontWeight:700,fontFamily:D,color:C.text,margin:"0 0 20px",display:"flex",alignItems:"center",gap:8 }}>
              <span style={{ fontSize:20 }}>👨‍⚕️</span> Available Doctors ({doctors.filter(d => d.isAvailable).length})
            </h3>

            {doctors.length > 0 ? (
              <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                {doctors.slice(0, 5).map(doc => (
                  <div key={doc._id} style={{ 
                    padding:12, 
                    background:C.surface, 
                    borderRadius:10,
                    border:`1px solid ${C.border}`
                  }}>
                    <div style={{ fontSize:13,fontWeight:600,fontFamily:B,color:C.text }}>
                      {doc.name}
                    </div>
                    <div style={{ fontSize:11,color:C.textMid,fontFamily:M,marginTop:2,marginBottom:6 }}>
                      {doc.department || "General"}
                    </div>
                    <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center" }}>
                      <span style={{ fontSize:10,color:C.textMid,fontFamily:M }}>
                        {doc.startTime} - {doc.endTime}
                      </span>
                      <span style={{ 
                        padding:"3px 8px",
                        borderRadius:5,
                        background:doc.isAvailable ? C.greenPale : C.amberPale,
                        color:doc.isAvailable ? C.green : C.amber,
                        fontSize:10,
                        fontFamily:M,
                        fontWeight:600
                      }}>
                        {doc.isAvailable ? "✓ Available" : "Busy"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ fontSize:13,color:C.textMid,padding:20,textAlign:"center" }}>
                Loading doctors...
              </div>
            )}
          </div>

          {/* Broadcast Alerts Section */}
          <div style={{ background:C.bg, borderRadius:16, border:`1px solid ${C.border}`, padding:28 }}>
            <h3 style={{ fontSize:18,fontWeight:700,fontFamily:D,color:C.text,margin:"0 0 20px",display:"flex",alignItems:"center",gap:8 }}>
              <span style={{ fontSize:20 }}>📢</span> Announcements
            </h3>

            {broadcasts.length > 0 ? (
              <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                {broadcasts.map((msg, idx) => (
                  <div key={idx} style={{ 
                    padding:12, 
                    background:C.surface, 
                    borderRadius:10,
                    border:`2px solid ${C.blue}`,
                    borderLeft:`4px solid ${C.blue}`
                  }}>
                    <div style={{ fontSize:12,fontFamily:B,color:C.text }}>
                      {msg.message || msg}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ fontSize:13,color:C.textMid,padding:20,textAlign:"center" }}>
                No announcements at the moment
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Features */}
      <div style={{ padding:"80px 40px", background:C.bg }}>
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
            <div key={i} style={{ padding:28, background:C.surface, borderRadius:16, border:`1px solid ${C.border}` }}>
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
