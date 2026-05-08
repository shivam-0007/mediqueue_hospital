// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import axios from "axios";

// const C = {
//   blue:"#0e63bd", blueDeep:"#0a4fa0", bluePale:"#e8f0fb",
//   bg:"#f7f5f0", surface:"#ffffff", border:"rgba(0,0,0,0.08)",
//   text:"#111827", textMid:"#4b5563", textMute:"#9ca3af",
//   green:"#059669", greenPale:"#ecfdf5",
// };
// const D = "'Playfair Display',Georgia,serif";
// const M = "'DM Mono','Courier New',monospace";
// const B = "Georgia,serif";

// export default function Register() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ name:"", email:"", password:"", dept:"" });
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

//   async function submit(e) {
//     e.preventDefault();
//     setError("");
//     if (!form.name || !form.email || !form.password || !form.dept) {
//       setError("Please fill in all fields.");
//       return;
//     }
//     setLoading(true);
//     try {
//       const res = await axios.post(`${API_URL}/api/auth/register`, {
//         name: form.name,
//         email: form.email,
//         password: form.password,
//         department: form.dept,
//         role: "staff"
//       });
      
//       localStorage.setItem("staffToken", res.data.token);
//       navigate("/admin");
//     } catch (err) {
//       setError(err.response?.data?.message || "Registration failed.");
//       setLoading(false);
//     }
//   }

//   return (
//     <div style={{ minHeight:"100vh", background:C.bg, display:"flex", flexDirection:"column" }}>
//       <nav style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
//         padding:"18px 40px", background:C.surface, borderBottom:`1px solid ${C.border}` }}>
//         <Link to="/" style={{ display:"flex", alignItems:"center", gap:10, textDecoration:"none" }}>
//           <div style={{ width:34,height:34,borderRadius:9,background:C.blue,
//             display:"flex",alignItems:"center",justifyContent:"center",
//             color:"#fff",fontSize:16,fontFamily:M,fontWeight:700 }}>M</div>
//           <div>
//             <div style={{ fontSize:15,fontWeight:700,fontFamily:D,color:C.text }}>MediQueue</div>
//             <div style={{ fontSize:9,fontFamily:M,color:C.textMute }}>SMART HOSPITAL QUEUE</div>
//           </div>
//         </Link>
//         <Link to="/login" style={{ fontFamily:D, fontSize:13, fontWeight:600,
//           color:C.blue, textDecoration:"none" }}>
//           Already have an account? Sign in →
//         </Link>
//       </nav>

//       <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", padding:"40px" }}>
//         <div style={{ width:"100%", maxWidth:500 }}>
//           <h2 style={{ fontSize:32,fontWeight:700,fontFamily:D,color:C.text,margin:"0 0 12px" }}>
//             Create your account
//           </h2>
//           <p style={{ color:C.textMid,fontFamily:B,fontSize:15,margin:"0 0 30px" }}>
//             Join as a staff member to access the queue management system.
//           </p>

//           {error && (
//             <div style={{ background:"#fef2f2",border:"1px solid rgba(220,38,38,0.2)",
//               borderRadius:10,padding:"12px 16px",marginBottom:20,
//               fontSize:13,color:"#dc2626",fontFamily:M }}>
//               {error}
//             </div>
//           )}

//           <form onSubmit={submit}>
//             <div style={{ marginBottom:18 }}>
//               <label style={{ display:"block", fontSize:11, fontFamily:M, color:C.textMid, marginBottom:7 }}>
//                 FULL NAME
//               </label>
//               <input type="text" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}
//                 style={{ width:"100%", padding:"12px 16px", borderRadius:10, fontSize:14, fontFamily:M,
//                   border:`1.5px solid ${C.border}`, background:C.surface, outline:"none" }} />
//             </div>
//             <div style={{ marginBottom:18 }}>
//               <label style={{ display:"block", fontSize:11, fontFamily:M, color:C.textMid, marginBottom:7 }}>
//                 EMAIL
//               </label>
//               <input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}
//                 style={{ width:"100%", padding:"12px 16px", borderRadius:10, fontSize:14, fontFamily:M,
//                   border:`1.5px solid ${C.border}`, background:C.surface, outline:"none" }} />
//             </div>
//             <div style={{ marginBottom:18 }}>
//               <label style={{ display:"block", fontSize:11, fontFamily:M, color:C.textMid, marginBottom:7 }}>
//                 DEPARTMENT
//               </label>
//               <select value={form.dept} onChange={e=>setForm({...form,dept:e.target.value})}
//                 style={{ width:"100%", padding:"12px 16px", borderRadius:10, fontSize:14, fontFamily:M,
//                   border:`1.5px solid ${C.border}`, background:C.surface, outline:"none" }}>
//                 <option value="">Select Department</option>
//                 <option value="General OPD">General OPD</option>
//                 <option value="Cardiology">Cardiology</option>
//                 <option value="Orthopaedics">Orthopaedics</option>
//                 <option value="Paediatrics">Paediatrics</option>
//                 <option value="ENT">ENT</option>
//               </select>
//             </div>
//             <div style={{ marginBottom:24 }}>
//               <label style={{ display:"block", fontSize:11, fontFamily:M, color:C.textMid, marginBottom:7 }}>
//                 PASSWORD
//               </label>
//               <input type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}
//                 style={{ width:"100%", padding:"12px 16px", borderRadius:10, fontSize:14, fontFamily:M,
//                   border:`1.5px solid ${C.border}`, background:C.surface, outline:"none" }} />
//             </div>
//             <button type="submit" disabled={loading} style={{
//               width:"100%", padding:"13px 0", borderRadius:10, border:"none",
//               background:loading?"#a5d6a7":C.green, color:"#fff", fontFamily:D, fontSize:16,
//               fontWeight:700, cursor:"pointer" }}>
//               {loading ? "Creating account…" : "Create account →"}
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }


// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";

// const C = {
//   blue:"#0e63bd", bluePale:"#e8f0fb",
//   bg:"#f7f5f0", surface:"#ffffff", border:"rgba(0,0,0,0.08)", border2:"rgba(14,99,189,0.2)",
//   text:"#111827", textMid:"#4b5563", textMute:"#9ca3af",
//   red:"#dc2626", redPale:"#fef2f2", green:"#059669", greenPale:"#ecfdf5",
// };
// const D = "'Playfair Display',Georgia,serif";
// const M = "'DM Mono','Courier New',monospace";
// const B = "Georgia,serif";

// const DEPTS = ["General OPD","Cardiology","Orthopaedics","Paediatrics","Neurology","ENT","Dermatology","Radiology"];
// const ROLES = ["Doctor","Head of Department","Nurse / Staff","Reception","Admin"];

// export default function Register() {
//   const navigate = useNavigate();
//   const [step, setStep] = useState(1);
//   const [form, setForm] = useState({
//     name:"", email:"", phone:"", password:"", confirm:"",
//     role:"Doctor", dept:"General OPD", staffId:"", counter:"",
//   });
//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [show, setShow] = useState(false);

//   function set(f, v) { setForm(p=>({...p,[f]:v})); setErrors(p=>({...p,[f]:""})); }

//   function validate1() {
//     const e = {};
//     if (!form.name.trim()) e.name = "Full name is required";
//     if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Valid email required";
//     if (!form.phone.match(/^\d{10}$/)) e.phone = "10-digit mobile required";
//     if (form.password.length < 6) e.password = "Min 6 characters";
//     if (form.password !== form.confirm) e.confirm = "Passwords do not match";
//     return e;
//   }
//   function validate2() {
//     const e = {};
//     if (!form.staffId.trim()) e.staffId = "Staff ID is required";
//     return e;
//   }

//   function next() {
//     if (step === 1) { const e = validate1(); if (Object.keys(e).length) { setErrors(e); return; } setStep(2); return; }
//     if (step === 2) {
//       const e = validate2(); if (Object.keys(e).length) { setErrors(e); return; }
//       setLoading(true);
//       setTimeout(() => { setLoading(false); setStep(3); }, 1000);
//     }
//   }

//   const F = (f, label, ph, type="text") => (
//     <div style={{ marginBottom:16 }}>
//       <label style={{ display:"block", fontSize:11, fontFamily:M, color:C.textMid, marginBottom:6, letterSpacing:"0.07em" }}>{label}</label>
//       <div style={{ position:"relative" }}>
//         <input type={f==="password"||f==="confirm" ? (show?"text":"password") : type}
//           value={form[f]} placeholder={ph}
//           onChange={e=>set(f,e.target.value)}
//           style={{ width:"100%",
//             padding:`11px ${f==="password"||f==="confirm"?"50px":"14px"} 11px 14px`,
//             borderRadius:10, fontSize:14, fontFamily:M, color:C.text,
//             border:`1.5px solid ${errors[f]?C.red:form[f]?C.blue:C.border}`,
//             background:errors[f]?C.redPale:C.surface,
//             outline:"none", boxSizing:"border-box" }} />
//         {(f==="password"||f==="confirm") && (
//           <button type="button" onClick={()=>setShow(s=>!s)} style={{
//             position:"absolute", right:12, top:"50%", transform:"translateY(-50%)",
//             background:"none", border:"none", cursor:"pointer",
//             fontSize:10, color:C.textMute, fontFamily:M }}>
//             {show?"HIDE":"SHOW"}
//           </button>
//         )}
//       </div>
//       {errors[f] && <div style={{ fontSize:12, color:C.red, marginTop:4, fontFamily:M }}>{errors[f]}</div>}
//     </div>
//   );

//   const SEL = (f, label, opts) => (
//     <div style={{ marginBottom:16 }}>
//       <label style={{ display:"block", fontSize:11, fontFamily:M, color:C.textMid, marginBottom:6, letterSpacing:"0.07em" }}>{label}</label>
//       <select value={form[f]} onChange={e=>set(f,e.target.value)} style={{
//         width:"100%", padding:"11px 14px", borderRadius:10, fontSize:14,
//         fontFamily:M, background:C.surface, color:C.text,
//         border:`1.5px solid ${C.border}`, outline:"none", boxSizing:"border-box", cursor:"pointer" }}>
//         {opts.map(o=><option key={o} value={o}>{o}</option>)}
//       </select>
//     </div>
//   );

//   return (
//     <div style={{ minHeight:"100vh", background:C.bg, display:"flex", flexDirection:"column" }}>
//       <nav style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
//         padding:"18px 40px", background:C.surface, borderBottom:`1px solid ${C.border}` }}>
//         <a href="/" style={{ display:"flex", alignItems:"center", gap:10, textDecoration:"none" }}>
//           <div style={{ width:34,height:34,borderRadius:9,background:C.blue,
//             display:"flex",alignItems:"center",justifyContent:"center",
//             color:"#fff",fontSize:16,fontFamily:M,fontWeight:700 }}>M</div>
//           <div>
//             <div style={{ fontSize:15,fontWeight:700,fontFamily:D,color:C.text,letterSpacing:"-0.02em" }}>MediQueue</div>
//             <div style={{ fontSize:9,fontFamily:M,color:C.textMute,letterSpacing:"0.08em" }}>SMART HOSPITAL QUEUE</div>
//           </div>
//         </a>
//         <Link to="/login" style={{ fontFamily:D,fontSize:13,fontWeight:600,color:C.blue,textDecoration:"none",border:`1.5px solid ${C.blue}`,padding:"7px 18px",borderRadius:7 }}>Sign in</Link>
//       </nav>

//       <div style={{ flex:1, display:"flex" }}>
//         {/* Left blue panel */}
//         <div style={{ width:"38%", background:C.blue, padding:"60px 48px",
//           display:"flex", flexDirection:"column", justifyContent:"center",
//           position:"relative", overflow:"hidden" }}>
//           <div style={{ position:"absolute",top:-80,right:-80,width:300,height:300,borderRadius:"50%",background:"rgba(255,255,255,0.07)" }} />
//           <div style={{ position:"absolute",bottom:-60,left:-40,width:220,height:220,borderRadius:"50%",background:"rgba(255,255,255,0.05)" }} />
//           <div style={{ position:"relative", zIndex:1 }}>
//             <div style={{ fontSize:11,fontFamily:M,color:"rgba(255,255,255,0.5)",letterSpacing:"0.12em",marginBottom:18,border:"1px solid rgba(255,255,255,0.2)",display:"inline-block",padding:"4px 12px",borderRadius:99 }}>STAFF REGISTRATION</div>
//             <h1 style={{ fontSize:36,fontWeight:700,fontFamily:D,color:"#fff",lineHeight:1.15,letterSpacing:"-0.03em",margin:"0 0 16px" }}>Join the<br/>MediQueue team.</h1>
//             <p style={{ fontSize:15,color:"rgba(255,255,255,0.72)",fontFamily:B,lineHeight:1.7,margin:"0 0 36px",maxWidth:300 }}>Create your staff account to access the full queue management dashboard.</p>

//             {/* Step indicators */}
//             {[{n:1,l:"Personal details"},{n:2,l:"Work information"},{n:3,l:"Account ready"}].map(s=>(
//               <div key={s.n} style={{ display:"flex",alignItems:"center",gap:14,marginBottom:14 }}>
//                 <div style={{ width:28,height:28,borderRadius:"50%",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:M,fontSize:12,fontWeight:700,
//                   background:step>s.n?"rgba(255,255,255,0.9)":step===s.n?"#fff":"rgba(255,255,255,0.15)",
//                   color:step>s.n?C.blue:step===s.n?C.blue:"rgba(255,255,255,0.55)" }}>
//                   {step>s.n?"✓":s.n}
//                 </div>
//                 <span style={{ fontSize:14,fontFamily:B,color:step>=s.n?"rgba(255,255,255,0.92)":"rgba(255,255,255,0.42)" }}>{s.l}</span>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Right form */}
//         <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", padding:"32px 52px" }}>
//           <div style={{ width:"100%", maxWidth:420 }}>
//             {step===3 ? (
//               <div style={{ textAlign:"center" }}>
//                 <div style={{ width:72,height:72,borderRadius:"50%",background:C.greenPale,border:"2px solid rgba(5,150,105,0.3)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:32,margin:"0 auto 24px" }}>✓</div>
//                 <h2 style={{ fontSize:28,fontWeight:700,fontFamily:D,color:C.text,margin:"0 0 10px",letterSpacing:"-0.03em" }}>Account created!</h2>
//                 <p style={{ fontSize:15,color:C.textMid,fontFamily:B,lineHeight:1.7,margin:"0 0 28px" }}>
//                   Welcome, <strong style={{ color:C.text }}>{form.name.split(" ")[0]}</strong>. Your account is pending admin approval. You'll receive an email at <strong style={{ color:C.blue }}>{form.email}</strong>.
//                 </p>
//                 <button onClick={()=>navigate("/login")} style={{ width:"100%",padding:"13px 0",borderRadius:10,border:"none",background:C.blue,color:"#fff",fontFamily:D,fontSize:16,fontWeight:700,cursor:"pointer" }}>Go to login →</button>
//               </div>
//             ) : (
//               <>
//                 <div style={{ marginBottom:24 }}>
//                   <div style={{ fontSize:11,fontFamily:M,letterSpacing:"0.1em",color:C.blue,background:C.bluePale,border:`1px solid ${C.border2}`,display:"inline-block",padding:"4px 12px",borderRadius:99,marginBottom:14 }}>STEP {step} OF 2</div>
//                   <h2 style={{ fontSize:26,fontWeight:700,fontFamily:D,color:C.text,margin:"0 0 4px",letterSpacing:"-0.03em" }}>{step===1?"Personal details":"Work information"}</h2>
//                   <p style={{ color:C.textMid,fontFamily:B,fontSize:14,margin:0 }}>{step===1?"Your name, contact and login credentials.":"Your role, department and staff ID."}</p>
//                 </div>

//                 {step===1 && <>{F("name","Full name","Dr. Firstname Lastname")}{F("email","Email address","you@hospital.com","email")}{F("phone","Mobile number","10-digit number","tel")}{F("password","Password","Min. 6 characters")}{F("confirm","Confirm password","Re-enter password")}</>}
//                 {step===2 && <>{SEL("role","Role / designation",ROLES)}{SEL("dept","Department",DEPTS)}{F("staffId","Staff / Employee ID","e.g. HOSP-2024-042")}{F("counter","Assigned counter (optional)","e.g. Counter 2")}</>}

//                 <button onClick={next} disabled={loading} style={{ width:"100%",padding:"13px 0",borderRadius:10,border:"none",background:loading?"#5a9ed6":C.blue,color:"#fff",fontFamily:D,fontSize:15,fontWeight:700,cursor:loading?"not-allowed":"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:10,marginTop:4 }}>
//                   {loading?(<><span style={{ display:"inline-block",width:15,height:15,border:"2px solid rgba(255,255,255,0.35)",borderTopColor:"#fff",borderRadius:"50%",animation:"mq-spin 0.8s linear infinite" }} />Creating account…</>):step===1?"Continue →":"Create account →"}
//                 </button>

//                 {step===2 && <button onClick={()=>setStep(1)} style={{ width:"100%",padding:"11px 0",borderRadius:10,marginTop:10,border:`1px solid ${C.border}`,background:"transparent",color:C.textMid,fontFamily:D,fontSize:14,cursor:"pointer" }}>← Back</button>}

//                 <p style={{ textAlign:"center",marginTop:20,fontSize:14,fontFamily:B,color:C.textMid }}>Already have an account?{" "}<Link to="/login" style={{ color:C.blue,fontWeight:700,textDecoration:"none",fontFamily:D }}>Sign in →</Link></p>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//       <style>{`@keyframes mq-spin{to{transform:rotate(360deg)}}`}</style>
//     </div>
//   );
// }


import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const C = {
  blue:"#0e63bd", bluePale:"#e8f0fb",
  bg:"#f7f5f0", surface:"#ffffff", border:"rgba(0,0,0,0.08)", border2:"rgba(14,99,189,0.2)",
  text:"#111827", textMid:"#4b5563", textMute:"#9ca3af",
  red:"#dc2626", redPale:"#fef2f2", green:"#059669", greenPale:"#ecfdf5",
};
const D = "'Playfair Display',Georgia,serif";
const M = "'DM Mono','Courier New',monospace";
const B = "Georgia,serif";

const DEPTS = ["General OPD","Cardiology","Orthopaedics","Paediatrics","Neurology","ENT","Dermatology","Radiology"];
const ROLES = ["Doctor","Head of Department","Nurse / Staff","Reception","Admin"];

export default function Register() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name:"", email:"", phone:"", password:"", confirm:"",
    role:"Doctor", dept:"General OPD", staffId:"", counter:"",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);

  function set(f, v) { setForm(p=>({...p,[f]:v})); setErrors(p=>({...p,[f]:""})); }

  function validate1() {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Valid email required";
    if (!form.phone.match(/^\d{10}$/)) e.phone = "10-digit mobile required";
    if (form.password.length < 6) e.password = "Min 6 characters";
    if (form.password !== form.confirm) e.confirm = "Passwords do not match";
    return e;
  }
  function validate2() {
    const e = {};
    if (!form.staffId.trim()) e.staffId = "Staff ID is required";
    return e;
  }

  // API call for staff registration
  async function registerStaff() {
    try {
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
      
      const response = await axios.post(`${API_URL}/api/auth/register-staff`, {
        name: form.name,
        email: form.email,
        password: form.password,
        department: form.dept
      });

      if (response.data.success) {
        setStep(3);
      }
    } catch (error) {
      setErrors({ submit: error.response?.data?.message || "Registration failed. Please try again." });
      setLoading(false);
    }
  }

  function next() {
    if (step === 1) { 
      const e = validate1(); 
      if (Object.keys(e).length) { setErrors(e); return; } 
      setStep(2); 
      return; 
    }
    if (step === 2) {
      const e = validate2(); 
      if (Object.keys(e).length) { setErrors(e); return; }
      setLoading(true);
      registerStaff();
    }
  }

  const F = (f, label, ph, type="text") => (
    <div style={{ marginBottom:16 }}>
      <label style={{ display:"block", fontSize:11, fontFamily:M, color:C.textMid, marginBottom:6, letterSpacing:"0.07em" }}>{label}</label>
      <div style={{ position:"relative" }}>
        <input type={f==="password"||f==="confirm" ? (show?"text":"password") : type}
          value={form[f]} placeholder={ph}
          onChange={e=>set(f,e.target.value)}
          style={{ width:"100%",
            padding:`11px ${f==="password"||f==="confirm"?"50px":"14px"} 11px 14px`,
            borderRadius:10, fontSize:14, fontFamily:M, color:C.text,
            border:`1.5px solid ${errors[f]?C.red:form[f]?C.blue:C.border}`,
            background:errors[f]?C.redPale:C.surface,
            outline:"none", boxSizing:"border-box" }} />
        {(f==="password"||f==="confirm") && (
          <button type="button" onClick={()=>setShow(s=>!s)} style={{
            position:"absolute", right:12, top:"50%", transform:"translateY(-50%)",
            background:"none", border:"none", cursor:"pointer",
            fontSize:10, color:C.textMute, fontFamily:M }}>
            {show?"HIDE":"SHOW"}
          </button>
        )}
      </div>
      {errors[f] && <div style={{ fontSize:12, color:C.red, marginTop:4, fontFamily:M }}>{errors[f]}</div>}
    </div>
  );

  const SEL = (f, label, opts) => (
    <div style={{ marginBottom:16 }}>
      <label style={{ display:"block", fontSize:11, fontFamily:M, color:C.textMid, marginBottom:6, letterSpacing:"0.07em" }}>{label}</label>
      <select value={form[f]} onChange={e=>set(f,e.target.value)} style={{
        width:"100%", padding:"11px 14px", borderRadius:10, fontSize:14,
        fontFamily:M, background:C.surface, color:C.text,
        border:`1.5px solid ${C.border}`, outline:"none", boxSizing:"border-box", cursor:"pointer" }}>
        {opts.map(o=><option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );

  return (
    <div style={{ minHeight:"100vh", background:C.bg, display:"flex", flexDirection:"column" }}>
      <nav style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
        padding:"18px 40px", background:C.surface, borderBottom:`1px solid ${C.border}` }}>
        <a href="/" style={{ display:"flex", alignItems:"center", gap:10, textDecoration:"none" }}>
          <div style={{ width:34,height:34,borderRadius:9,background:C.blue,
            display:"flex",alignItems:"center",justifyContent:"center",
            color:"#fff",fontSize:16,fontFamily:M,fontWeight:700 }}>M</div>
          <div>
            <div style={{ fontSize:15,fontWeight:700,fontFamily:D,color:C.text,letterSpacing:"-0.02em" }}>MediQueue</div>
            <div style={{ fontSize:9,fontFamily:M,color:C.textMute,letterSpacing:"0.08em" }}>SMART HOSPITAL QUEUE</div>
          </div>
        </a>
        <Link to="/login" style={{ fontFamily:D,fontSize:13,fontWeight:600,color:C.blue,textDecoration:"none",border:`1.5px solid ${C.blue}`,padding:"7px 18px",borderRadius:7 }}>Sign in</Link>
      </nav>

      <div style={{ flex:1, display:"flex" }}>
        {/* Left blue panel */}
        <div style={{ width:"38%", background:C.blue, padding:"60px 48px",
          display:"flex", flexDirection:"column", justifyContent:"center",
          position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute",top:-80,right:-80,width:300,height:300,borderRadius:"50%",background:"rgba(255,255,255,0.07)" }} />
          <div style={{ position:"absolute",bottom:-60,left:-40,width:220,height:220,borderRadius:"50%",background:"rgba(255,255,255,0.05)" }} />
          <div style={{ position:"relative", zIndex:1 }}>
            <div style={{ fontSize:11,fontFamily:M,color:"rgba(255,255,255,0.5)",letterSpacing:"0.12em",marginBottom:18,border:"1px solid rgba(255,255,255,0.2)",display:"inline-block",padding:"4px 12px",borderRadius:99 }}>STAFF REGISTRATION</div>
            <h1 style={{ fontSize:36,fontWeight:700,fontFamily:D,color:"#fff",lineHeight:1.15,letterSpacing:"-0.03em",margin:"0 0 16px" }}>Join the<br/>MediQueue team.</h1>
            <p style={{ fontSize:15,color:"rgba(255,255,255,0.72)",fontFamily:B,lineHeight:1.7,margin:"0 0 36px",maxWidth:300 }}>Create your staff account to access the full queue management dashboard.</p>

            {/* Step indicators */}
            {[{n:1,l:"Personal details"},{n:2,l:"Work information"},{n:3,l:"Account ready"}].map(s=>(
              <div key={s.n} style={{ display:"flex",alignItems:"center",gap:14,marginBottom:14 }}>
                <div style={{ width:28,height:28,borderRadius:"50%",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:M,fontSize:12,fontWeight:700,
                  background:step>s.n?"rgba(255,255,255,0.9)":step===s.n?"#fff":"rgba(255,255,255,0.15)",
                  color:step>s.n?C.blue:step===s.n?C.blue:"rgba(255,255,255,0.55)" }}>
                  {step>s.n?"✓":s.n}
                </div>
                <span style={{ fontSize:14,fontFamily:B,color:step>=s.n?"rgba(255,255,255,0.92)":"rgba(255,255,255,0.42)" }}>{s.l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right form */}
        <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", padding:"32px 52px" }}>
          <div style={{ width:"100%", maxWidth:420 }}>
            {step===3 ? (
              <div style={{ textAlign:"center" }}>
                <div style={{ width:72,height:72,borderRadius:"50%",background:C.greenPale,border:"2px solid rgba(5,150,105,0.3)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:32,margin:"0 auto 24px" }}>✓</div>
                <h2 style={{ fontSize:28,fontWeight:700,fontFamily:D,color:C.text,margin:"0 0 10px",letterSpacing:"-0.03em" }}>Account created!</h2>
                <p style={{ fontSize:15,color:C.textMid,fontFamily:B,lineHeight:1.7,margin:"0 0 28px" }}>
                  Welcome, <strong style={{ color:C.text }}>{form.name.split(" ")[0]}</strong>. Your account is pending admin approval. You'll receive an email at <strong style={{ color:C.blue }}>{form.email}</strong>.
                </p>
                <button onClick={()=>navigate("/login")} style={{ width:"100%",padding:"13px 0",borderRadius:10,border:"none",background:C.blue,color:"#fff",fontFamily:D,fontSize:16,fontWeight:700,cursor:"pointer" }}>Go to login →</button>
              </div>
            ) : (
              <>
                <div style={{ marginBottom:24 }}>
                  <div style={{ fontSize:11,fontFamily:M,letterSpacing:"0.1em",color:C.blue,background:C.bluePale,border:`1px solid ${C.border2}`,display:"inline-block",padding:"4px 12px",borderRadius:99,marginBottom:14 }}>STEP {step} OF 2</div>
                  <h2 style={{ fontSize:26,fontWeight:700,fontFamily:D,color:C.text,margin:"0 0 4px",letterSpacing:"-0.03em" }}>{step===1?"Personal details":"Work information"}</h2>
                  <p style={{ color:C.textMid,fontFamily:B,fontSize:14,margin:0 }}>{step===1?"Your name, contact and login credentials.":"Your role, department and staff ID."}</p>
                </div>

                {errors.submit && (
                  <div style={{ background:C.redPale, border:`1px solid ${C.red}`, borderRadius:10, padding:"12px 16px", marginBottom:20, fontSize:13, color:C.red, fontFamily:M }}>
                    {errors.submit}
                  </div>
                )}

                {step===1 && <>{F("name","Full name","Dr. Firstname Lastname")}{F("email","Email address","you@hospital.com","email")}{F("phone","Mobile number","10-digit number","tel")}{F("password","Password","Min. 6 characters")}{F("confirm","Confirm password","Re-enter password")}</>}
                {step===2 && <>{SEL("role","Role / designation",ROLES)}{SEL("dept","Department",DEPTS)}{F("staffId","Staff / Employee ID","e.g. HOSP-2024-042")}{F("counter","Assigned counter (optional)","e.g. Counter 2")}</>}

                <button onClick={next} disabled={loading} style={{ width:"100%",padding:"13px 0",borderRadius:10,border:"none",background:loading?"#5a9ed6":C.blue,color:"#fff",fontFamily:D,fontSize:15,fontWeight:700,cursor:loading?"not-allowed":"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:10,marginTop:4 }}>
                  {loading?(<><span style={{ display:"inline-block",width:15,height:15,border:"2px solid rgba(255,255,255,0.35)",borderTopColor:"#fff",borderRadius:"50%",animation:"mq-spin 0.8s linear infinite" }} />Creating account…</>):step===1?"Continue →":"Create account →"}
                </button>

                {step===2 && <button onClick={()=>setStep(1)} style={{ width:"100%",padding:"11px 0",borderRadius:10,marginTop:10,border:`1px solid ${C.border}`,background:"transparent",color:C.textMid,fontFamily:D,fontSize:14,cursor:"pointer" }}>← Back</button>}

                <p style={{ textAlign:"center",marginTop:20,fontSize:14,fontFamily:B,color:C.textMid }}>Already have an account?{" "}<Link to="/login" style={{ color:C.blue,fontWeight:700,textDecoration:"none",fontFamily:D }}>Sign in →</Link></p>
              </>
            )}
          </div>
        </div>
      </div>
      <style>{`@keyframes mq-spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
