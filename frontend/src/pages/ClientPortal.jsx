import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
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

const DEPTS = ["General OPD","Cardiology","Orthopaedics","Paediatrics","ENT","Neurology","Dermatology","Radiology"];
const PRIORITIES = [
  { id:"critical", label:"Critical", desc:"Severe/Emergency", color:C.red },
  { id:"urgent", label:"Urgent", desc:"Need quick attention", color:C.amber },
  { id:"normal", label:"Standard", desc:"Regular checkup", color:C.green }
];

function Spinner() {
  return <span style={{ display:"inline-block", width:12, height:12, border:"2px solid rgba(14,99,189,0.3)", borderTopColor:C.blue, borderRadius:"50%", animation:"spin 0.6s linear infinite" }}/>
}

export default function ClientPortal() {
  const navigate = useNavigate();
  const socket = useSocket();
  
  const [mode, setMode] = useState("register"); // "register" or "check-status"
  const [step, setStep] = useState(1); // 1=dept, 2=priority, 3=details, 4=success
  const [department, setDepartment] = useState("");
  const [priority, setPriority] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");
  const [token, setToken] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [broadcasts, setBroadcasts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [smsStatus, setSmsStatus] = useState("");
  
  // Check Queue Status states
  const [checkToken, setCheckToken] = useState("");
  const [queueStatus, setQueueStatus] = useState(null);
  const [queueLoading, setQueueLoading] = useState(false);
  const [queueError, setQueueError] = useState("");
  
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  // Fetch doctors for selected department
  useEffect(() => {
    if (department && step === 2) {
      fetchDoctorsForDept();
    }
  }, [department, step]);

  // Fetch existing broadcasts on mount
  useEffect(() => {
    const fetchBroadcasts = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/broadcast`);
        if (res.data.success) {
          setBroadcasts(res.data.broadcasts.slice(0, 5));
        }
      } catch (err) {
        console.error("Error fetching broadcasts:", err);
      }
    };
    fetchBroadcasts();
  }, [API_URL]);

  // Socket listeners for real-time broadcast updates
  useEffect(() => {
    if (!socket) return;
    socket.on('broadcast_alert', (data) => {
      setBroadcasts(prev => [...prev, data].slice(-5));
    });
    return () => socket.off('broadcast_alert');
  }, [socket]);

  const fetchDoctorsForDept = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/staff/available?dept=${department}`);
      setDoctors(res.data.doctors || []);
    } catch (err) {
      console.error("Error fetching doctors:", err);
    }
  };

  const generateToken = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const randomChar = chars.charAt(Math.floor(Math.random() * chars.length));
    const randomNum = String(Math.floor(Math.random() * 900) + 100);
    return `${randomChar}${randomNum}`;
  };

  const handleSubmit = async () => {
    if (!name || !phone) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);
    const generatedToken = generateToken();
    
    try {
      const res = await axios.post(`${API_URL}/api/queue/register`, {
        name,
        age: age ? parseInt(age) : null,
        phone,
        token: generatedToken,
        department,
        priority
      });

      setToken(generatedToken);
      setSmsStatus(`✓ SMS sent to ${phone}`);
      setStep(4);
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
      setSmsStatus("✗ SMS failed to send");
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (step === 1 && !department) {
      alert("Please select a department");
      return;
    }
    if (step === 2 && !priority) {
      alert("Please select priority level");
      return;
    }
    setStep(step + 1);
  };

  const handleReset = () => {
    setStep(1);
    setDepartment("");
    setPriority("");
    setName("");
    setAge("");
    setPhone("");
    setToken("");
    setSmsStatus("");
  };

  const downloadToken = () => {
    const text = `MediQueue Token\nToken: ${token}\nDepartment: ${department}\nPriority: ${priority.toUpperCase()}\nName: ${name}`;
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text));
    element.setAttribute('download', `token_${token}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // Check Queue Status by Token
  const handleCheckStatus = async () => {
    if (!checkToken.trim()) {
      setQueueError("Please enter your token");
      return;
    }

    setQueueLoading(true);
    setQueueError("");
    setQueueStatus(null);

    try {
      const res = await axios.get(`${API_URL}/api/queue/check`, {
        params: { token: checkToken.trim().toUpperCase() }
      });

      if (!res.data.success) {
        setQueueError(res.data.message || "Token not found");
        setQueueLoading(false);
        return;
      }

      const patient = res.data.patient;
      const position = res.data.position;

      setQueueStatus({
        ...patient,
        position: position,
        estimatedWait: position > 0 ? `${position * 5}-${position * 5 + 5} mins` : 'Being attended',
        totalInQueue: position + 5 // approximate count
      });
    } catch (error) {
      console.error("Error checking status:", error);
      setQueueError(error.response?.data?.message || "Error fetching queue status. Please try again.");
    } finally {
      setQueueLoading(false);
    }
  };

  const resetCheckStatus = () => {
    setCheckToken("");
    setQueueStatus(null);
    setQueueError("");
  };

  return (
    <div style={{ minHeight:"100vh", background:C.bg, display:"flex", flexDirection:"column" }}>
      <style>{`@keyframes spin { to { transform: rotate(360deg) } } @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }`}</style>
      
      {/* Navbar */}
      <nav style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"16px 32px", background:C.surface, borderBottom:`1px solid ${C.border}`, position:"sticky", top:0, zIndex:100 }}>
        <a href="/" style={{ display:"flex", alignItems:"center", gap:10, textDecoration:"none" }}>
          <div style={{ width:36,height:36,borderRadius:10,background:C.blue,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:16,fontFamily:M,fontWeight:700 }}>M</div>
          <div>
            <div style={{ fontSize:15,fontWeight:700,fontFamily:D,color:C.text,letterSpacing:"-0.02em" }}>MediQueue</div>
            <div style={{ fontSize:9,fontFamily:M,color:C.textMute,letterSpacing:"0.08em" }}>PATIENT PORTAL</div>
          </div>
        </a>
        <button onClick={() => navigate("/")} style={{ padding:"8px 18px", borderRadius:8, border:`1px solid ${C.border}`, background:"transparent", color:C.blue, fontFamily:D, fontSize:13, fontWeight:600, cursor:"pointer" }}>
          ← Back Home
        </button>
      </nav>

      {/* Main Content */}
      <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", padding:"40px 20px" }}>
        <div style={{ maxWidth:600, width:"100%" }}>
          
          {/* Mode Selector */}
          <div style={{ display:"flex", gap:12, marginBottom:32, backgroundColor:C.surface, padding:8, borderRadius:12, border:`1px solid ${C.border}` }}>
            <button
              onClick={() => {
                setMode("register");
                setStep(1);
                resetCheckStatus();
              }}
              style={{
                flex:1,
                padding:"10px 16px",
                borderRadius:10,
                border:"none",
                background:mode === "register" ? C.blue : "transparent",
                color:mode === "register" ? "#fff" : C.text,
                fontFamily:D,
                fontSize:13,
                fontWeight:600,
                cursor:"pointer",
                transition:"all 0.2s ease"
              }}
            >
              📋 Register
            </button>
            <button
              onClick={() => {
                setMode("check-status");
                resetCheckStatus();
              }}
              style={{
                flex:1,
                padding:"10px 16px",
                borderRadius:10,
                border:"none",
                background:mode === "check-status" ? C.blue : "transparent",
                color:mode === "check-status" ? "#fff" : C.text,
                fontFamily:D,
                fontSize:13,
                fontWeight:600,
                cursor:"pointer",
                transition:"all 0.2s ease"
              }}
            >
              📊 Check Status
            </button>
          </div>

          {/* CHECK QUEUE STATUS MODE */}
          {mode === "check-status" && (
            <div style={{ animation:"fadeIn 0.3s ease" }}>
              <h2 style={{ fontSize:28,fontWeight:700,fontFamily:D,color:C.text,margin:"0 0 12px" }}>Check Queue Status</h2>
              <p style={{ color:C.textMid,fontFamily:B,fontSize:14,margin:"0 0 28px" }}>Enter your token to see your position and wait time</p>
              
              {!queueStatus ? (
                <div>
                  <div style={{ marginBottom:20 }}>
                    <label style={{ display:"block",fontSize:12,fontFamily:M,color:C.textMid,margin:"0 0 8px",letterSpacing:"0.1em" }}>Your Token *</label>
                    <div style={{ display:"flex", gap:10 }}>
                      <input 
                        type="text" 
                        value={checkToken} 
                        onChange={e => setCheckToken(e.target.value.toUpperCase())}
                        onKeyPress={e => e.key === 'Enter' && handleCheckStatus()}
                        placeholder="e.g., A123"
                        style={{ 
                          flex:1,
                          padding:"12px",
                          borderRadius:10,
                          fontSize:14,
                          fontFamily:M,
                          fontWeight:600,
                          border:`2px solid ${C.border}`,
                          background:C.bg,
                          outline:"none",
                          boxSizing:"border-box"
                        }}
                      />
                      <button 
                        onClick={handleCheckStatus}
                        disabled={queueLoading || !checkToken.trim()}
                        style={{
                          padding:"12px 24px",
                          borderRadius:10,
                          border:"none",
                          background:queueLoading || !checkToken.trim() ? C.border : C.blue,
                          color:queueLoading || !checkToken.trim() ? C.textMid : "#fff",
                          fontFamily:D,
                          fontSize:13,
                          fontWeight:600,
                          cursor:queueLoading || !checkToken.trim() ? "not-allowed" : "pointer",
                          display:"flex",
                          alignItems:"center",
                          justifyContent:"center",
                          gap:6,
                          whiteSpace:"nowrap"
                        }}
                      >
                        {queueLoading ? <Spinner /> : "Check"}
                      </button>
                    </div>
                  </div>

                  {queueError && (
                    <div style={{
                      background:C.redPale,
                      border:`1px solid ${C.red}`,
                      borderRadius:10,
                      padding:"12px 14px",
                      fontSize:13,
                      fontFamily:B,
                      color:C.red,
                      marginBottom:20
                    }}>
                      ✗ {queueError}
                    </div>
                  )}

                  <div style={{ background:C.bluePale, border:`1px solid ${C.blue}`, borderRadius:12, padding:16, textAlign:"center" }}>
                    <div style={{ fontSize:12, fontFamily:M, color:C.blue, marginBottom:8 }}>💡 TIP</div>
                    <div style={{ fontSize:13, fontFamily:B, color:C.blue }}>Your token was sent to your registered phone number via SMS</div>
                  </div>
                </div>
              ) : (
                <div>
                  {/* Status Badge */}
                  <div style={{
                    display:"flex",
                    alignItems:"center",
                    justifyContent:"space-between",
                    background:queueStatus.status === 'called' ? C.amberPale : queueStatus.status === 'completed' ? C.greenPale : C.surface,
                    border:`2px solid ${queueStatus.status === 'called' ? C.amber : queueStatus.status === 'completed' ? C.green : C.border}`,
                    borderRadius:12,
                    padding:"16px 20px",
                    marginBottom:20
                  }}>
                    <div>
                      <div style={{ fontSize:12, fontFamily:M, color:C.textMid, marginBottom:4 }}>STATUS</div>
                      <div style={{ fontSize:18, fontWeight:700, fontFamily:D, color:queueStatus.status === 'called' ? C.amber : queueStatus.status === 'completed' ? C.green : C.blue }}>
                        {queueStatus.status === 'waiting' && '⏳ Waiting'}
                        {queueStatus.status === 'called' && '📢 Called'}
                        {queueStatus.status === 'completed' && '✓ Completed'}
                      </div>
                    </div>
                    <div style={{ textAlign:"right" }}>
                      <div style={{ fontSize:11, fontFamily:M, color:C.textMid, marginBottom:4 }}>TOKEN</div>
                      <div style={{ fontSize:20, fontWeight:700, fontFamily:M, color:C.blue }}>{queueStatus.token}</div>
                    </div>
                  </div>

                  {/* Queue Position Info */}
                  {queueStatus.status === 'waiting' && (
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:20 }}>
                      <div style={{ background:C.bluePale, border:`1px solid ${C.blue}`, borderRadius:10, padding:16, textAlign:"center" }}>
                        <div style={{ fontSize:11, fontFamily:M, color:C.blue, letterSpacing:"0.1em", marginBottom:6 }}>YOUR POSITION</div>
                        <div style={{ fontSize:32, fontWeight:700, fontFamily:M, color:C.blue }}>{queueStatus.position}</div>
                        <div style={{ fontSize:11, fontFamily:B, color:C.textMid, marginTop:6 }}>of {queueStatus.totalInQueue} patients</div>
                      </div>
                      <div style={{ background:`${C.green}11`, border:`1px solid ${C.green}`, borderRadius:10, padding:16, textAlign:"center" }}>
                        <div style={{ fontSize:11, fontFamily:M, color:C.green, letterSpacing:"0.1em", marginBottom:6 }}>ESTIMATED WAIT</div>
                        <div style={{ fontSize:18, fontWeight:700, fontFamily:D, color:C.green }}>{queueStatus.estimatedWait}</div>
                        <div style={{ fontSize:10, fontFamily:B, color:C.textMid, marginTop:6 }}>⏱️ Based on 5 min/patient</div>
                      </div>
                    </div>
                  )}

                  {/* Patient Details */}
                  <div style={{ background:C.surface, borderRadius:12, padding:18, marginBottom:20 }}>
                    <h3 style={{ fontSize:12, fontFamily:M, color:C.textMid, letterSpacing:"0.1em", margin:"0 0 14px", textTransform:"uppercase" }}>Your Details</h3>
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, fontSize:12, fontFamily:B }}>
                      <div>
                        <div style={{ color:C.textMid, fontSize:11, fontFamily:M, marginBottom:4 }}>Name</div>
                        <div style={{ color:C.text, fontWeight:600 }}>{queueStatus.name}</div>
                      </div>
                      <div>
                        <div style={{ color:C.textMid, fontSize:11, fontFamily:M, marginBottom:4 }}>Department</div>
                        <div style={{ color:C.text, fontWeight:600 }}>{queueStatus.department}</div>
                      </div>
                      <div>
                        <div style={{ color:C.textMid, fontSize:11, fontFamily:M, marginBottom:4 }}>Priority</div>
                        <div style={{ 
                          color:queueStatus.priority === 'critical' ? C.red : queueStatus.priority === 'urgent' ? C.amber : C.green,
                          fontWeight:600,
                          textTransform:"uppercase"
                        }}>
                          {queueStatus.priority}
                        </div>
                      </div>
                      <div>
                        <div style={{ color:C.textMid, fontSize:11, fontFamily:M, marginBottom:4 }}>Phone</div>
                        <div style={{ color:C.text, fontWeight:600 }}>{queueStatus.phone}</div>
                      </div>
                      {queueStatus.age && (
                        <div>
                          <div style={{ color:C.textMid, fontSize:11, fontFamily:M, marginBottom:4 }}>Age</div>
                          <div style={{ color:C.text, fontWeight:600 }}>{queueStatus.age} yrs</div>
                        </div>
                      )}
                      {queueStatus.status === 'called' && (
                        <div>
                          <div style={{ color:C.textMid, fontSize:11, fontFamily:M, marginBottom:4 }}>Called At</div>
                          <div style={{ color:C.text, fontWeight:600 }}>
                            {new Date(queueStatus.calledAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div style={{ display:"flex", gap:12 }}>
                    <button 
                      onClick={resetCheckStatus}
                      style={{ 
                        flex:1,
                        padding:"12px",
                        borderRadius:12,
                        border:`2px solid ${C.border}`,
                        background:"transparent",
                        color:C.text,
                        fontFamily:D,
                        fontSize:13,
                        fontWeight:600,
                        cursor:"pointer" 
                      }}
                    >
                      Check Another Token
                    </button>
                    <button 
                      onClick={() => navigate("/")}
                      style={{ 
                        flex:1,
                        padding:"12px",
                        borderRadius:12,
                        border:"none",
                        background:C.blue,
                        color:"#fff",
                        fontFamily:D,
                        fontSize:13,
                        fontWeight:600,
                        cursor:"pointer" 
                      }}
                    >
                      Back Home
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* REGISTER MODE - Original UI */}
          {mode === "register" && (
            <>
          {step === 1 && (
            <div style={{ animation:"fadeIn 0.3s ease" }}>
              <h2 style={{ fontSize:28,fontWeight:700,fontFamily:D,color:C.text,margin:"0 0 12px" }}>Select Department</h2>
              <p style={{ color:C.textMid,fontFamily:B,fontSize:14,margin:"0 0 28px" }}>Choose the medical department you need</p>
              
              <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(140px, 1fr))",gap:14,marginBottom:32 }}>
                {DEPTS.map(dept => (
                  <button
                    key={dept}
                    onClick={() => setDepartment(dept)}
                    style={{
                      padding:"18px 14px",
                      borderRadius:12,
                      border:`2px solid ${department === dept ? C.blue : C.border}`,
                      background:department === dept ? C.bluePale : C.bg,
                      color:department === dept ? C.blue : C.text,
                      fontFamily:B,fontSize:13,fontWeight:600,
                      cursor:"pointer",
                      transition:"all 0.2s ease",
                      textAlign:"center"
                    }}
                  >
                    {dept}
                  </button>
                ))}
              </div>

              <button onClick={handleNext} style={{ width:"100%",padding:"14px",borderRadius:12,border:"none",background:C.blue,color:"#fff",fontFamily:D,fontSize:14,fontWeight:700,cursor:"pointer" }}>
                Continue →
              </button>
            </div>
          )}

          {/* STEP 2: Select Priority & View Doctors */}
          {step === 2 && (
            <div style={{ animation:"fadeIn 0.3s ease" }}>
              <h2 style={{ fontSize:28,fontWeight:700,fontFamily:D,color:C.text,margin:"0 0 12px" }}>Select Priority Level</h2>
              <p style={{ color:C.textMid,fontFamily:B,fontSize:14,margin:"0 0 28px" }}>Choose based on urgency • Available doctors shown below</p>
              
              <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(150px, 1fr))",gap:14,marginBottom:32 }}>
                {PRIORITIES.map(p => (
                  <button
                    key={p.id}
                    onClick={() => setPriority(p.id)}
                    style={{
                      padding:"16px 12px",
                      borderRadius:12,
                      border:`2px solid ${priority === p.id ? p.color : C.border}`,
                      background:priority === p.id ? `${p.color}11` : C.bg,
                      color:priority === p.id ? p.color : C.text,
                      fontFamily:B,fontSize:13,fontWeight:600,
                      cursor:"pointer",
                      textAlign:"center"
                    }}
                  >
                    <div style={{ fontSize:12,fontFamily:M,marginBottom:4 }}>{p.label}</div>
                    <div style={{ fontSize:11,opacity:0.7 }}>{p.desc}</div>
                  </button>
                ))}
              </div>

              {/* Available Doctors */}
              <div style={{ marginBottom:28 }}>
                <h3 style={{ fontSize:14,fontFamily:M,color:C.textMid,letterSpacing:"0.1em",margin:"0 0 14px",textTransform:"uppercase" }}>Available Doctors</h3>
                {doctors.length > 0 ? (
                  <div style={{ display:"grid",gap:12 }}>
                    {doctors.map(doc => (
                      <div key={doc._id} style={{ padding:"14px",borderRadius:10,border:`1px solid ${C.border}`,background:C.surface,display:"flex",justifyContent:"space-between",alignItems:"center" }}>
                        <div>
                          <div style={{ fontSize:13,fontWeight:600,fontFamily:B,color:C.text }}>{doc.name}</div>
                          <div style={{ fontSize:11,color:C.textMid,fontFamily:M }}>
                            {doc.startTime} - {doc.endTime}
                          </div>
                        </div>
                        <div style={{ 
                          padding:"4px 10px",
                          borderRadius:6,
                          background:doc.isAvailable ? C.greenPale : C.amberPale,
                          color:doc.isAvailable ? C.green : C.amber,
                          fontSize:11,
                          fontFamily:M,
                          fontWeight:600
                        }}>
                          {doc.isAvailable ? "Available" : "Busy"}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={{ fontSize:13,color:C.textMid,padding:"12px",textAlign:"center" }}>No doctors available for this department</div>
                )}
              </div>

              <div style={{ display:"flex",gap:12 }}>
                <button onClick={() => setStep(1)} style={{ flex:1,padding:"12px",borderRadius:12,border:`2px solid ${C.border}`,background:"transparent",color:C.text,fontFamily:D,fontSize:13,fontWeight:600,cursor:"pointer" }}>
                  ← Back
                </button>
                <button onClick={handleNext} disabled={!priority} style={{ flex:1,padding:"12px",borderRadius:12,border:"none",background:priority ? C.blue : C.border,color:priority ? "#fff" : C.textMid,fontFamily:D,fontSize:13,fontWeight:600,cursor:priority ? "pointer" : "not-allowed" }}>
                  Continue →
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Patient Details */}
          {step === 3 && (
            <div style={{ animation:"fadeIn 0.3s ease" }}>
              <h2 style={{ fontSize:28,fontWeight:700,fontFamily:D,color:C.text,margin:"0 0 12px" }}>Your Details</h2>
              <p style={{ color:C.textMid,fontFamily:B,fontSize:14,margin:"0 0 28px" }}>Complete your information to generate token</p>
              
              <div style={{ marginBottom:18 }}>
                <label style={{ display:"block",fontSize:12,fontFamily:M,color:C.textMid,margin:"0 0 6px",letterSpacing:"0.1em" }}>Full Name *</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={e => setName(e.target.value)}
                  placeholder="Enter your full name"
                  style={{ width:"100%",padding:"10px 12px",borderRadius:10,fontSize:13,fontFamily:B,border:`1px solid ${C.border}`,background:C.bg,outline:"none",boxSizing:"border-box" }}
                />
              </div>

              <div style={{ marginBottom:18 }}>
                <label style={{ display:"block",fontSize:12,fontFamily:M,color:C.textMid,margin:"0 0 6px",letterSpacing:"0.1em" }}>Age</label>
                <input 
                  type="number" 
                  value={age} 
                  onChange={e => setAge(e.target.value)}
                  placeholder="Enter your age"
                  style={{ width:"100%",padding:"10px 12px",borderRadius:10,fontSize:13,fontFamily:B,border:`1px solid ${C.border}`,background:C.bg,outline:"none",boxSizing:"border-box" }}
                />
              </div>

              <div style={{ marginBottom:28 }}>
                <label style={{ display:"block",fontSize:12,fontFamily:M,color:C.textMid,margin:"0 0 6px",letterSpacing:"0.1em" }}>Phone Number *</label>
                <input 
                  type="tel" 
                  value={phone} 
                  onChange={e => setPhone(e.target.value)}
                  placeholder="+1 (555) 123-4567"
                  style={{ width:"100%",padding:"10px 12px",borderRadius:10,fontSize:13,fontFamily:B,border:`1px solid ${C.border}`,background:C.bg,outline:"none",boxSizing:"border-box" }}
                />
                <div style={{ fontSize:11,color:C.textMid,marginTop:6 }}>SMS token confirmation will be sent to this number</div>
              </div>

              <div style={{ display:"flex",gap:12 }}>
                <button onClick={() => setStep(2)} style={{ flex:1,padding:"12px",borderRadius:12,border:`2px solid ${C.border}`,background:"transparent",color:C.text,fontFamily:D,fontSize:13,fontWeight:600,cursor:"pointer" }}>
                  ← Back
                </button>
                <button onClick={handleSubmit} disabled={loading || !name || !phone} style={{ flex:1,padding:"12px",borderRadius:12,border:"none",background:!name || !phone || loading ? C.border : C.blue,color:!name || !phone || loading ? C.textMid : "#fff",fontFamily:D,fontSize:13,fontWeight:600,cursor:!loading ? "pointer" : "wait",display:"flex",alignItems:"center",justifyContent:"center",gap:8 }}>
                  {loading ? <span style={{ display:"inline-block",width:14,height:14,border:`2px solid #fff`,borderRadius:"50%",animation:"spin 1s linear infinite" }} /> : "Generate Token"}
                  {!loading && "→"}
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Success */}
          {step === 4 && (
            <div style={{ animation:"fadeIn 0.3s ease",textAlign:"center" }}>
              <div style={{ fontSize:48,marginBottom:16 }}>✓</div>
              <h2 style={{ fontSize:28,fontWeight:700,fontFamily:D,color:C.green,margin:"0 0 8px" }}>Token Generated!</h2>
              <p style={{ color:C.textMid,fontFamily:B,fontSize:14,margin:"0 0 32px" }}>Your queue position is confirmed</p>
              
              <div style={{ background:C.bluePale,border:`2px solid ${C.blue}`,borderRadius:14,padding:"24px",marginBottom:24 }}>
                <div style={{ fontSize:11,fontFamily:M,color:C.blue,letterSpacing:"0.1em",marginBottom:8 }}>YOUR TOKEN</div>
                <div style={{ fontSize:48,fontWeight:700,fontFamily:M,color:C.blue,letterSpacing:"0.15em" }}>{token}</div>
              </div>

              <div style={{ background:C.surface,borderRadius:12,padding:"18px",marginBottom:20,textAlign:"left" }}>
                <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,fontSize:12,fontFamily:B,marginBottom:16 }}>
                  <div>
                    <div style={{ color:C.textMid,fontSize:11,fontFamily:M,marginBottom:4 }}>Department</div>
                    <div style={{ color:C.text,fontWeight:600 }}>{department}</div>
                  </div>
                  <div>
                    <div style={{ color:C.textMid,fontSize:11,fontFamily:M,marginBottom:4 }}>Priority</div>
                    <div style={{ color:C.text,fontWeight:600,textTransform:"uppercase" }}>{priority}</div>
                  </div>
                  <div>
                    <div style={{ color:C.textMid,fontSize:11,fontFamily:M,marginBottom:4 }}>Name</div>
                    <div style={{ color:C.text,fontWeight:600 }}>{name}</div>
                  </div>
                  <div>
                    <div style={{ color:C.textMid,fontSize:11,fontFamily:M,marginBottom:4 }}>Phone</div>
                    <div style={{ color:C.text,fontWeight:600 }}>{phone}</div>
                  </div>
                </div>
              </div>

              {smsStatus && (
                <div style={{ background:C.greenPale,border:`1px solid ${C.green}`,borderRadius:10,padding:"12px",marginBottom:20,fontSize:12,fontFamily:B,color:C.green }}>
                  {smsStatus}
                </div>
              )}

              <div style={{ display:"flex",gap:12 }}>
                <button onClick={downloadToken} style={{ flex:1,padding:"12px",borderRadius:12,border:`2px solid ${C.blue}`,background:"transparent",color:C.blue,fontFamily:D,fontSize:13,fontWeight:600,cursor:"pointer" }}>
                  ↓ Download Token
                </button>
                <button onClick={handleReset} style={{ flex:1,padding:"12px",borderRadius:12,border:"none",background:C.blue,color:"#fff",fontFamily:D,fontSize:13,fontWeight:600,cursor:"pointer" }}>
                  Register Another
                </button>
              </div>

              <div style={{ marginTop:28,textAlign:"center" }}>
                <a href="/" style={{ color:C.blue,fontFamily:B,fontSize:12,textDecoration:"none",borderBottom:`1px solid ${C.blue}` }}>
                  View Live Queue Status →
                </a>
              </div>
            </div>
          )}
            </>
          )}
        </div>
      </div>

      {/* Announcements Section */}
      {broadcasts.length > 0 && (
        <div style={{ padding:"40px", background:C.surface, borderTop:`1px solid ${C.border}`, borderBottom:`1px solid ${C.border}` }}>
          <div style={{ maxWidth:1400, margin:"0 auto" }}>
            <h2 style={{ fontSize:20, fontWeight:700, fontFamily:D, color:C.text, margin:"0 0 24px", display:"flex", alignItems:"center", gap:8 }}>
              <span style={{ fontSize:22 }}>📢</span> Live Announcements
            </h2>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(280px, 1fr))", gap:16 }}>
              {broadcasts.map((msg, idx) => (
                <div 
                  key={idx}
                  style={{ 
                    padding:16, 
                    background:C.bg, 
                    borderRadius:12,
                    border:`2px solid ${C.blue}`,
                    borderLeft:`4px solid ${C.blue}`,
                    animation:"fadeIn 0.3s ease"
                  }}
                >
                  <div style={{ fontSize:13, fontFamily:B, color:C.text, lineHeight:1.6 }}>
                    {msg.message || msg}
                  </div>
                  {msg.time && (
                    <div style={{ fontSize:10, color:C.textMid, fontFamily:M, marginTop:8 }}>
                      {msg.time}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div style={{ padding:"16px",textAlign:"center",background:C.surface,borderTop:`1px solid ${C.border}`,fontFamily:M,fontSize:11,color:C.textMid}}>
        MediQueue © {new Date().getFullYear()} - Patient Portal
      </div>
    </div>
  );
}
