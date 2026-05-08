// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// const C = {
//   blue:"#0e63bd", blueDeep:"#0a4fa0", bluePale:"#e8f0fb", blueMid:"rgba(14,99,189,0.15)",
//   bg:"#f7f5f0", surface:"#ffffff", border:"rgba(0,0,0,0.08)", border2:"rgba(14,99,189,0.2)",
//   text:"#111827", textMid:"#4b5563", textMute:"#9ca3af",
//   red:"#dc2626", redPale:"#fef2f2",
// };
// const D = "'Playfair Display',Georgia,serif";
// const M = "'DM Mono','Courier New',monospace";
// const B = "Georgia,serif";

// export default function Login() {
//   const navigate = useNavigate();
//   const [form, setForm]       = useState({ email:"", password:"" });
//   const [error, setError]     = useState("");
//   const [loading, setLoading] = useState(false);
//   const [show, setShow]       = useState(false);
//   const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

//   async function submit(e) {
//     e.preventDefault();
//     setError("");
//     if (!form.email || !form.password) { setError("Please fill in all fields."); return; }
//     setLoading(true);
//     try {
//       const res = await axios.post(`${API_URL}/api/auth/login`, {
//         email: form.email,
//         password: form.password
//       });
      
//       localStorage.setItem("staffToken", res.data.token);
//       localStorage.setItem("staffUser", JSON.stringify(res.data.user));
      
//       navigate("/admin");
//     } catch (err) {
//       setError(err.response?.data?.message || "Login failed. Please try again.");
//       setLoading(false);
//     }
//   }

//   const inp = (field, placeholder, type="text") => (
//     <div style={{ marginBottom:18 }}>
//       <label style={{ display:"block", fontSize:11, fontFamily:M,
//         color:C.textMid, marginBottom:7, letterSpacing:"0.07em" }}>
//         {placeholder.toUpperCase()}
//       </label>
//       <div style={{ position:"relative" }}>
//         <input type={field==="password"?(show?"text":"password"):type}
//           value={form[field]} placeholder={field==="email"?"admin@smartqueue.com":"••••••••"}
//           autoComplete={field==="email"?"email":"current-password"}
//           onChange={e=>setForm(p=>({...p,[field]:e.target.value}))}
//           style={{ width:"100%", padding:`12px ${field==="password"?"52px":16}px 12px 16px`,
//             borderRadius:10, fontSize:14, fontFamily:M, color:C.text,
//             border:`1.5px solid ${form[field]?C.blue:C.border}`,
//             background:C.surface, outline:"none", boxSizing:"border-box",
//             transition:"border-color 0.18s" }} />
//         {field==="password" && (
//           <button type="button" onClick={()=>setShow(s=>!s)} style={{
//             position:"absolute", right:12, top:"50%", transform:"translateY(-50%)",
//             background:"none", border:"none", cursor:"pointer",
//             fontSize:11, color:C.textMute, fontFamily:M, letterSpacing:"0.04em" }}>
//             {show?"HIDE":"SHOW"}
//           </button>
//         )}
//       </div>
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
//         <a href="/register" style={{ fontFamily:D, fontSize:13, fontWeight:600,
//           color:C.blue, textDecoration:"none",
//           border:`1.5px solid ${C.blue}`, padding:"7px 18px", borderRadius:7 }}>
//           Create account
//         </a>
//       </nav>

//       <div style={{ flex:1, display:"flex" }}>
//         <div style={{ width:"42%", background:C.blue, padding:"64px 52px",
//           display:"flex", flexDirection:"column", justifyContent:"center",
//           position:"relative", overflow:"hidden" }}>
//           <div style={{ position:"absolute",top:-90,right:-90,width:320,height:320,
//             borderRadius:"50%",background:"rgba(255,255,255,0.07)" }} />
//           <div style={{ position:"absolute",bottom:-60,left:-50,width:240,height:240,
//             borderRadius:"50%",background:"rgba(255,255,255,0.05)" }} />

//           <div style={{ position:"relative", zIndex:1 }}>
//             <div style={{ fontSize:11,fontFamily:M,color:"rgba(255,255,255,0.5)",
//               letterSpacing:"0.12em",marginBottom:18,
//               display:"inline-block",
//               border:"1px solid rgba(255,255,255,0.2)",
//               padding:"4px 12px",borderRadius:99 }}>ADMIN / DOCTOR PORTAL</div>
//             <h1 style={{ fontSize:40,fontWeight:700,fontFamily:D,color:"#fff",
//               lineHeight:1.1,letterSpacing:"-0.03em",margin:"0 0 18px" }}>
//               Welcome back,<br/>hospital staff.
//             </h1>
//             <p style={{ fontSize:15,color:"rgba(255,255,255,0.72)",fontFamily:B,
//               lineHeight:1.7,margin:"0 0 40px",maxWidth:340 }}>
//               Sign in to manage your live queue, call patients, set priorities, and view analytics.
//             </p>
//           </div>
//         </div>

//         <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center",
//           padding:"40px 52px" }}>
//           <div style={{ width:"100%", maxWidth:400 }}>
//             <div style={{ marginBottom:30 }}>
//               <div style={{ fontSize:11,fontFamily:M,letterSpacing:"0.1em",
//                 color:C.blue,background:C.bluePale,border:`1px solid ${C.border2}`,
//                 display:"inline-block",padding:"4px 12px",borderRadius:99,marginBottom:14 }}>
//                 STAFF LOGIN
//               </div>
//               <h2 style={{ fontSize:26,fontWeight:700,fontFamily:D,
//                 color:C.text,margin:"0 0 6px",letterSpacing:"-0.03em" }}>
//                 Sign in to dashboard
//               </h2>
//               <p style={{ color:C.textMid,fontFamily:B,fontSize:15,margin:0 }}>
//                 Use your hospital staff credentials.
//               </p>
//             </div>

//             {error && (
//               <div style={{ background:C.redPale,border:"1px solid rgba(220,38,38,0.2)",
//                 borderRadius:10,padding:"12px 16px",marginBottom:20,
//                 fontSize:13,color:C.red,fontFamily:M }}>
//                 {error}
//               </div>
//             )}

//             <form onSubmit={submit}>
//               {inp("email","Email address","email")}
//               {inp("password","Password","password")}
//               <button type="submit" disabled={loading} style={{
//                 width:"100%",padding:"13px 0",borderRadius:10,border:"none",
//                 background:loading?"#5a9ed6":C.blue,color:"#fff",
//                 fontFamily:D,fontSize:16,fontWeight:700,
//                 cursor:loading?"not-allowed":"pointer",
//                 display:"flex",alignItems:"center",justifyContent:"center",gap:10,
//                 transition:"background 0.18s",marginTop:4,
//               }}>
//                 {loading?"Signing in…":"Sign in →"}
//               </button>
//             </form>

//             <div style={{ marginTop:24,padding:"14px 18px",
//               background:C.bluePale,border:`1px solid ${C.border2}`,borderRadius:12 }}>
//               <div style={{ fontSize:10,fontFamily:M,color:C.blue,fontWeight:700,
//                 letterSpacing:"0.08em",marginBottom:6 }}>DEMO CREDENTIALS</div>
//               <div style={{ fontSize:12,fontFamily:M,color:C.textMid,lineHeight:1.8 }}>
//                 Email: admin@smartqueue.com<br/>
//                 Password: admin123
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       <style>{`@keyframes mq-spin{to{transform:rotate(360deg)}}`}</style>
//     </div>
//   );
// }



// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";

// const C = {
//   blue:"#0e63bd", blueDeep:"#0a4fa0", bluePale:"#e8f0fb", blueMid:"rgba(14,99,189,0.15)",
//   bg:"#f7f5f0", surface:"#ffffff", border:"rgba(0,0,0,0.08)", border2:"rgba(14,99,189,0.2)",
//   text:"#111827", textMid:"#4b5563", textMute:"#9ca3af",
//   red:"#dc2626", redPale:"#fef2f2",
// };
// const D = "'Playfair Display',Georgia,serif";
// const M = "'DM Mono','Courier New',monospace";
// const B = "Georgia,serif";

// export default function Login() {
//   const navigate = useNavigate();
//   const [form, setForm]       = useState({ email:"", password:"" });
//   const [error, setError]     = useState("");
//   const [loading, setLoading] = useState(false);
//   const [show, setShow]       = useState(false);

//   function submit(e) {
//     e.preventDefault();
//     setError("");
//     if (!form.email || !form.password) { setError("Please fill in all fields."); return; }
//     setLoading(true);
//     setTimeout(() => {
//       if (form.email === "admin@hospital.com" && form.password === "admin123") {
//         localStorage.setItem("token", "mock-jwt-token");
//         localStorage.setItem("adminName", "Dr. Admin");
//         navigate("/admin");
//       } else {
//         setError("Invalid credentials. Use the demo credentials below.");
//         setLoading(false);
//       }
//     }, 900);
//   }

//   const inp = (field, placeholder, type="text") => (
//     <div style={{ marginBottom:18 }}>
//       <label style={{ display:"block", fontSize:11, fontFamily:M,
//         color:C.textMid, marginBottom:7, letterSpacing:"0.07em" }}>
//         {placeholder.toUpperCase()}
//       </label>
//       <div style={{ position:"relative" }}>
//         <input type={field==="password"?(show?"text":"password"):type}
//           value={form[field]} placeholder={field==="email"?"admin@hospital.com":"••••••••"}
//           autoComplete={field==="email"?"email":"current-password"}
//           onChange={e=>setForm(p=>({...p,[field]:e.target.value}))}
//           style={{ width:"100%", padding:`12px ${field==="password"?"52px":16}px 12px 16px`,
//             borderRadius:10, fontSize:14, fontFamily:M, color:C.text,
//             border:`1.5px solid ${form[field]?C.blue:C.border}`,
//             background:C.surface, outline:"none", boxSizing:"border-box",
//             transition:"border-color 0.18s" }} />
//         {field==="password" && (
//           <button type="button" onClick={()=>setShow(s=>!s)} style={{
//             position:"absolute", right:12, top:"50%", transform:"translateY(-50%)",
//             background:"none", border:"none", cursor:"pointer",
//             fontSize:11, color:C.textMute, fontFamily:M, letterSpacing:"0.04em" }}>
//             {show?"HIDE":"SHOW"}
//           </button>
//         )}
//       </div>
//     </div>
//   );

//   return (
//     <div style={{ minHeight:"100vh", background:C.bg, display:"flex", flexDirection:"column" }}>
//       {/* Navbar — identical to Home */}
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
//         <Link to="/register" style={{ fontFamily:D, fontSize:13, fontWeight:600,
//           color:C.blue, textDecoration:"none",
//           border:`1.5px solid ${C.blue}`, padding:"7px 18px", borderRadius:7 }}>
//           Create account
//         </Link>
//       </nav>

//       {/* Body: left blue panel + right form */}
//       <div style={{ flex:1, display:"flex" }}>

//         {/* ── Left: Blue info panel ── */}
//         <div style={{ width:"42%", background:C.blue, padding:"64px 52px",
//           display:"flex", flexDirection:"column", justifyContent:"center",
//           position:"relative", overflow:"hidden" }}>
//           <div style={{ position:"absolute",top:-90,right:-90,width:320,height:320,
//             borderRadius:"50%",background:"rgba(255,255,255,0.07)" }} />
//           <div style={{ position:"absolute",bottom:-60,left:-50,width:240,height:240,
//             borderRadius:"50%",background:"rgba(255,255,255,0.05)" }} />

//           <div style={{ position:"relative", zIndex:1 }}>
//             <div style={{ fontSize:11,fontFamily:M,color:"rgba(255,255,255,0.5)",
//               letterSpacing:"0.12em",marginBottom:18,
//               display:"inline-block",
//               border:"1px solid rgba(255,255,255,0.2)",
//               padding:"4px 12px",borderRadius:99 }}>ADMIN / DOCTOR PORTAL</div>
//             <h1 style={{ fontSize:40,fontWeight:700,fontFamily:D,color:"#fff",
//               lineHeight:1.1,letterSpacing:"-0.03em",margin:"0 0 18px" }}>
//               Welcome back,<br/>hospital staff.
//             </h1>
//             <p style={{ fontSize:15,color:"rgba(255,255,255,0.72)",fontFamily:B,
//               lineHeight:1.7,margin:"0 0 40px",maxWidth:340 }}>
//               Sign in to manage your live queue, call patients, set priorities, and view analytics — all in one place.
//             </p>
//             <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
//               {["Live queue dashboard with priority triage",
//                 "Call next patient & manage counters",
//                 "Critical / Urgent / Normal priority control",
//                 "Analytics — wait times, throughput, peak hours",
//                 "Manage doctors, counters & departments",
//                 "Broadcast alerts to waiting patients"].map((f,i)=>(
//                 <div key={i} style={{ display:"flex",alignItems:"center",gap:10,
//                   fontSize:14,color:"rgba(255,255,255,0.85)",fontFamily:B }}>
//                   <div style={{ width:5,height:5,borderRadius:"50%",
//                     background:"rgba(255,255,255,0.55)",flexShrink:0 }} />
//                   {f}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* ── Right: Login form ── */}
//         <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center",
//           padding:"40px 52px" }}>
//           <div style={{ width:"100%", maxWidth:400 }}>

//             <div style={{ marginBottom:30 }}>
//               <div style={{ fontSize:11,fontFamily:M,letterSpacing:"0.1em",
//                 color:C.blue,background:C.bluePale,border:`1px solid ${C.border2}`,
//                 display:"inline-block",padding:"4px 12px",borderRadius:99,marginBottom:14 }}>
//                 STAFF LOGIN
//               </div>
//               <h2 style={{ fontSize:26,fontWeight:700,fontFamily:D,
//                 color:C.text,margin:"0 0 6px",letterSpacing:"-0.03em" }}>
//                 Sign in to dashboard
//               </h2>
//               <p style={{ color:C.textMid,fontFamily:B,fontSize:15,margin:0 }}>
//                 Use your hospital staff credentials.
//               </p>
//             </div>

//             {error && (
//               <div style={{ background:C.redPale,border:"1px solid rgba(220,38,38,0.2)",
//                 borderRadius:10,padding:"12px 16px",marginBottom:20,
//                 fontSize:13,color:C.red,fontFamily:M }}>
//                 {error}
//               </div>
//             )}

//             <form onSubmit={submit}>
//               {inp("email","Email address","email")}
//               {inp("password","Password","password")}
//               <button type="submit" disabled={loading} style={{
//                 width:"100%",padding:"13px 0",borderRadius:10,border:"none",
//                 background:loading?"#5a9ed6":C.blue,color:"#fff",
//                 fontFamily:D,fontSize:16,fontWeight:700,
//                 cursor:loading?"not-allowed":"pointer",
//                 display:"flex",alignItems:"center",justifyContent:"center",gap:10,
//                 transition:"background 0.18s",marginTop:4,
//               }}>
//                 {loading?(
//                   <><span style={{ display:"inline-block",width:15,height:15,
//                     border:"2px solid rgba(255,255,255,0.35)",borderTopColor:"#fff",
//                     borderRadius:"50%",animation:"mq-spin 0.8s linear infinite" }} />
//                   Signing in…</>
//                 ):"Sign in →"}
//               </button>
//             </form>

//             <p style={{ textAlign:"center",marginTop:22,fontSize:14,fontFamily:B,color:C.textMid }}>
//               No account?{" "}
//               <Link to="/register" style={{ color:C.blue,fontWeight:700,textDecoration:"none",fontFamily:D }}>
//                 Register here →
//               </Link>
//             </p>

//             {/* Demo hint card */}
//             <div style={{ marginTop:24,padding:"14px 18px",
//               background:C.bluePale,border:`1px solid ${C.border2}`,borderRadius:12 }}>
//               <div style={{ fontSize:10,fontFamily:M,color:C.blue,fontWeight:700,
//                 letterSpacing:"0.08em",marginBottom:6 }}>DEMO CREDENTIALS</div>
//               <div style={{ fontSize:12,fontFamily:M,color:C.textMid,lineHeight:1.8 }}>
//                 Email &nbsp;: admin@hospital.com<br/>
//                 Password: admin123
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       <style>{`@keyframes mq-spin{to{transform:rotate(360deg)}}`}</style>
//     </div>
//   );
// }


import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const C = {
  blue:"#0e63bd", blueDeep:"#0a4fa0", bluePale:"#e8f0fb", blueMid:"rgba(14,99,189,0.15)",
  bg:"#f7f5f0", surface:"#ffffff", border:"rgba(0,0,0,0.08)", border2:"rgba(14,99,189,0.2)",
  text:"#111827", textMid:"#4b5563", textMute:"#9ca3af",
  red:"#dc2626", redPale:"#fef2f2",
};
const D = "'Playfair Display',Georgia,serif";
const M = "'DM Mono','Courier New',monospace";
const B = "Georgia,serif";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm]       = useState({ email:"", password:"" });
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);
  const [show, setShow]       = useState(false);

  function submit(e) {
    e.preventDefault();
    setError("");
    if (!form.email || !form.password) { setError("Please fill in all fields."); return; }
    setLoading(true);
    setTimeout(() => {
      if (form.email === "admin@hospital.com" && form.password === "admin123") {
        localStorage.setItem("token", "mock-jwt-token");
        localStorage.setItem("adminName", "Dr. Admin");
        navigate("/admin");
      } else {
        setError("Invalid credentials. Use the demo credentials below.");
        setLoading(false);
      }
    }, 900);
  }

  const inp = (field, placeholder, type="text") => (
    <div style={{ marginBottom:18 }}>
      <label style={{ display:"block", fontSize:11, fontFamily:M,
        color:C.textMid, marginBottom:7, letterSpacing:"0.07em" }}>
        {placeholder.toUpperCase()}
      </label>
      <div style={{ position:"relative" }}>
        <input type={field==="password"?(show?"text":"password"):type}
          value={form[field]} placeholder={field==="email"?"admin@hospital.com":"••••••••"}
          autoComplete={field==="email"?"email":"current-password"}
          onChange={e=>setForm(p=>({...p,[field]:e.target.value}))}
          style={{ width:"100%", padding:`12px ${field==="password"?"52px":16}px 12px 16px`,
            borderRadius:10, fontSize:14, fontFamily:M, color:C.text,
            border:`1.5px solid ${form[field]?C.blue:C.border}`,
            background:C.surface, outline:"none", boxSizing:"border-box",
            transition:"border-color 0.18s" }} />
        {field==="password" && (
          <button type="button" onClick={()=>setShow(s=>!s)} style={{
            position:"absolute", right:12, top:"50%", transform:"translateY(-50%)",
            background:"none", border:"none", cursor:"pointer",
            fontSize:11, color:C.textMute, fontFamily:M, letterSpacing:"0.04em" }}>
            {show?"HIDE":"SHOW"}
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div style={{ minHeight:"100vh", background:C.bg, display:"flex", flexDirection:"column" }}>
      {/* Navbar — identical to Home */}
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
        <Link to="/register" style={{ fontFamily:D, fontSize:13, fontWeight:600,
          color:C.blue, textDecoration:"none",
          border:`1.5px solid ${C.blue}`, padding:"7px 18px", borderRadius:7 }}>
          Create account
        </Link>
      </nav>

      {/* Body: left blue panel + right form */}
      <div style={{ flex:1, display:"flex" }}>

        {/* ── Left: Blue info panel ── */}
        <div style={{ width:"42%", background:C.blue, padding:"64px 52px",
          display:"flex", flexDirection:"column", justifyContent:"center",
          position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute",top:-90,right:-90,width:320,height:320,
            borderRadius:"50%",background:"rgba(255,255,255,0.07)" }} />
          <div style={{ position:"absolute",bottom:-60,left:-50,width:240,height:240,
            borderRadius:"50%",background:"rgba(255,255,255,0.05)" }} />

          <div style={{ position:"relative", zIndex:1 }}>
            <div style={{ fontSize:11,fontFamily:M,color:"rgba(255,255,255,0.5)",
              letterSpacing:"0.12em",marginBottom:18,
              display:"inline-block",
              border:"1px solid rgba(255,255,255,0.2)",
              padding:"4px 12px",borderRadius:99 }}>ADMIN / DOCTOR PORTAL</div>
            <h1 style={{ fontSize:40,fontWeight:700,fontFamily:D,color:"#fff",
              lineHeight:1.1,letterSpacing:"-0.03em",margin:"0 0 18px" }}>
              Welcome back,<br/>hospital staff.
            </h1>
            <p style={{ fontSize:15,color:"rgba(255,255,255,0.72)",fontFamily:B,
              lineHeight:1.7,margin:"0 0 40px",maxWidth:340 }}>
              Sign in to manage your live queue, call patients, set priorities, and view analytics — all in one place.
            </p>
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              {["Live queue dashboard with priority triage",
                "Call next patient & manage counters",
                "Critical / Urgent / Normal priority control",
                "Analytics — wait times, throughput, peak hours",
                "Manage doctors, counters & departments",
                "Broadcast alerts to waiting patients"].map((f,i)=>(
                <div key={i} style={{ display:"flex",alignItems:"center",gap:10,
                  fontSize:14,color:"rgba(255,255,255,0.85)",fontFamily:B }}>
                  <div style={{ width:5,height:5,borderRadius:"50%",
                    background:"rgba(255,255,255,0.55)",flexShrink:0 }} />
                  {f}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Right: Login form ── */}
        <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center",
          padding:"40px 52px" }}>
          <div style={{ width:"100%", maxWidth:400 }}>

            <div style={{ marginBottom:30 }}>
              <div style={{ fontSize:11,fontFamily:M,letterSpacing:"0.1em",
                color:C.blue,background:C.bluePale,border:`1px solid ${C.border2}`,
                display:"inline-block",padding:"4px 12px",borderRadius:99,marginBottom:14 }}>
                STAFF LOGIN
              </div>
              <h2 style={{ fontSize:26,fontWeight:700,fontFamily:D,
                color:C.text,margin:"0 0 6px",letterSpacing:"-0.03em" }}>
                Sign in to dashboard
              </h2>
              <p style={{ color:C.textMid,fontFamily:B,fontSize:15,margin:0 }}>
                Use your hospital staff credentials.
              </p>
            </div>

            {error && (
              <div style={{ background:C.redPale,border:"1px solid rgba(220,38,38,0.2)",
                borderRadius:10,padding:"12px 16px",marginBottom:20,
                fontSize:13,color:C.red,fontFamily:M }}>
                {error}
              </div>
            )}

            <form onSubmit={submit}>
              {inp("email","Email address","email")}
              {inp("password","Password","password")}
              <button type="submit" disabled={loading} style={{
                width:"100%",padding:"13px 0",borderRadius:10,border:"none",
                background:loading?"#5a9ed6":C.blue,color:"#fff",
                fontFamily:D,fontSize:16,fontWeight:700,
                cursor:loading?"not-allowed":"pointer",
                display:"flex",alignItems:"center",justifyContent:"center",gap:10,
                transition:"background 0.18s",marginTop:4,
              }}>
                {loading?(
                  <><span style={{ display:"inline-block",width:15,height:15,
                    border:"2px solid rgba(255,255,255,0.35)",borderTopColor:"#fff",
                    borderRadius:"50%",animation:"mq-spin 0.8s linear infinite" }} />
                  Signing in…</>
                ):"Sign in →"}
              </button>
            </form>

            <p style={{ textAlign:"center",marginTop:22,fontSize:14,fontFamily:B,color:C.textMid }}>
              No account?{" "}
              <Link to="/register" style={{ color:C.blue,fontWeight:700,textDecoration:"none",fontFamily:D }}>
                Register here →
              </Link>
            </p>

            {/* Demo hint card */}
            <div style={{ marginTop:24,padding:"14px 18px",
              background:C.bluePale,border:`1px solid ${C.border2}`,borderRadius:12 }}>
              <div style={{ fontSize:10,fontFamily:M,color:C.blue,fontWeight:700,
                letterSpacing:"0.08em",marginBottom:6 }}>DEMO CREDENTIALS</div>
              <div style={{ fontSize:12,fontFamily:M,color:C.textMid,lineHeight:1.8 }}>
                Email &nbsp;: admin@hospital.com<br/>
                Password: admin123
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes mq-spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
